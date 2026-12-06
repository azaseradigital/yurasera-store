import { env } from "../../_generated/server"
import { authComponent } from "../../auth"
import type { QueryCtx, MutationCtx } from "../../_generated/server"
import { normalizeEmail, parseAdminEmails, type AdminRole } from "./admin_roles"

// Field ADMIN_EMAILS dideklarasikan di convex.config.ts
const authEnv = env as typeof env & {
  ADMIN_EMAILS?: string
}

/**
 * Daftar email pemilik toko dari env ADMIN_EMAILS (fallback bawaan).
 */
export function getOwnerEmails(): string[] {
  return parseAdminEmails(authEnv.ADMIN_EMAILS || process.env.ADMIN_EMAILS)
}

/**
 * Memeriksa apakah email pengguna adalah pemilik toko (ADMIN_EMAILS).
 * Pemilik selalu admin dan tidak dapat dicabut dari panel.
 */
export function isAuthorizedAdminEmail(email: string | null | undefined): boolean {
  const normalizedEmail = normalizeEmail(email)
  if (!normalizedEmail) return false
  return getOwnerEmails().includes(normalizedEmail)
}

/**
 * Memeriksa apakah email terdaftar sebagai admin tambahan di tabel admins.
 */
export async function isDatabaseAdminEmail(
  ctx: QueryCtx | MutationCtx,
  email: string | null | undefined,
): Promise<boolean> {
  const normalizedEmail = normalizeEmail(email)
  if (!normalizedEmail) return false

  const entry = await ctx.db
    .query("admins")
    .withIndex("by_email", (q) => q.eq("email", normalizedEmail))
    .first()

  return entry !== null
}

/**
 * Menentukan peran pengguna dari sesi saat ini, menggabungkan
 * pemilik dari env dengan admin tambahan di database.
 */
export async function resolveAdminAccess(
  ctx: QueryCtx | MutationCtx,
  email: string | null | undefined,
): Promise<{ role: AdminRole; isAdmin: boolean; isOwner: boolean }> {
  const normalizedEmail = normalizeEmail(email)
  if (!normalizedEmail) {
    return { role: "customer", isAdmin: false, isOwner: false }
  }

  const isOwner = getOwnerEmails().includes(normalizedEmail)
  const isDatabaseAdmin = !isOwner && (await isDatabaseAdminEmail(ctx, normalizedEmail))
  const role: AdminRole = isOwner ? "owner" : isDatabaseAdmin ? "admin" : "customer"

  return { role, isAdmin: role !== "customer", isOwner }
}

/**
 * Memastikan pemanggil memiliki sesi autentikasi admin yang valid dan
 * berhak sebagai admin (pemilik toko atau admin tambahan).
 */
export async function requireAdmin(ctx: QueryCtx | MutationCtx) {
  const user = await authComponent.safeGetAuthUser(ctx)
  if (!user) {
    throw new Error("Akses ditolak: Diperlukan sesi autentikasi admin")
  }

  const access = await resolveAdminAccess(ctx, user.email)
  if (!access.isAdmin) {
    throw new Error("Akses ditolak: Akun Anda tidak memiliki hak akses admin")
  }

  return user
}

/**
 * Mengambil user terautentikasi atau null bila tidak ada sesi.
 */
export async function getAuthenticatedUser(ctx: QueryCtx | MutationCtx) {
  return await authComponent.safeGetAuthUser(ctx)
}

/**
 * Membersihkan dan menormalkan format nomor telepon Indonesia.
 * Menghilangkan karakter non-digit dan menstandarkan prefix internasional ke format lokal '08'.
 * Contoh: "+62 812-3456-7890" -> "081234567890"
 */
export function normalizeIndonesianPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.startsWith("62")) {
    cleaned = "0" + cleaned.slice(2)
  }
  return cleaned
}

/**
 * Validasi nomor telepon Indonesia:
 * - Diawali dengan prefix '08' atau '628'
 * - Panjang total antara 10 hingga 15 digit angka
 */
export function isValidIndonesianPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.length < 10 || cleaned.length > 15) {
    return false
  }
  return cleaned.startsWith("08") || cleaned.startsWith("628")
}

/**
 * Memformat nomor telepon untuk tautan direct chat WhatsApp internasional.
 * Contoh: "081234567890" -> "6281234567890"
 */
export function formatPhoneForWhatsAppLink(phone: string): string {
  let cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1)
  }
  return cleaned
}

/**
 * Format nomor telepon untuk tampilan teks rapi:
 * "081234567890" -> "0812-3456-7890"
 */
export function formatPhoneNumberForDisplay(phone: string): string {
  const normalized = normalizeIndonesianPhoneNumber(phone)
  if (normalized.length >= 10 && normalized.startsWith("08")) {
    const p1 = normalized.slice(0, 4)
    const p2 = normalized.slice(4, 8)
    const p3 = normalized.slice(8)
    return `${p1}-${p2}-${p3}`
  }
  return phone
}
