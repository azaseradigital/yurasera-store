/**
 * Logika murni penentuan peran admin, tanpa dependensi Convex.
 * Dipisahkan agar dapat diuji langsung oleh node --test.
 */

export const DEFAULT_OWNER_EMAILS = [
  "azalitrusa@gmail.com",
  "admin@yurasera.id",
] as const

export type AdminRole = "owner" | "admin" | "customer"

/**
 * Menormalkan email untuk perbandingan: trim dan huruf kecil.
 */
export function normalizeEmail(email: string | null | undefined): string {
  return (email ?? "").trim().toLowerCase()
}

/**
 * Mengurai daftar email pemilik dari env ADMIN_EMAILS.
 * Nilai kosong memakai daftar bawaan.
 */
export function parseAdminEmails(
  raw: string | null | undefined,
  fallback: readonly string[] = DEFAULT_OWNER_EMAILS,
): string[] {
  const source = raw && raw.trim() ? raw : fallback.join(",")
  return Array.from(
    new Set(
      source
        .split(",")
        .map((email) => normalizeEmail(email))
        .filter(Boolean),
    ),
  )
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email))
}

/**
 * Menentukan peran sebuah email:
 * - owner: email pemilik dari ADMIN_EMAILS (selalu admin, tidak bisa dicabut)
 * - admin: admin tambahan di tabel admins
 * - customer: pengguna biasa
 */
export function resolveAdminRole(params: {
  email: string | null | undefined
  ownerEmails: readonly string[]
  databaseAdminEmails: readonly string[]
}): AdminRole {
  const email = normalizeEmail(params.email)
  if (!email) return "customer"

  const owners = params.ownerEmails.map((ownerEmail) => normalizeEmail(ownerEmail))
  if (owners.includes(email)) return "owner"

  const databaseAdmins = params.databaseAdminEmails.map((adminEmail) =>
    normalizeEmail(adminEmail),
  )
  if (databaseAdmins.includes(email)) return "admin"

  return "customer"
}

/**
 * Memeriksa apakah akses admin tambahan boleh dicabut.
 * Pemilik toko dan akun sendiri tidak boleh dicabut agar tidak terjadi lockout.
 */
export function canRevokeAdminAccess(params: {
  actorEmail: string | null | undefined
  targetEmail: string | null | undefined
  ownerEmails: readonly string[]
}):
  | { allowed: true }
  | { allowed: false; reason: string } {
  const target = normalizeEmail(params.targetEmail)
  const actor = normalizeEmail(params.actorEmail)

  if (!isValidEmail(target)) {
    return { allowed: false, reason: "Alamat email tidak valid" }
  }

  const owners = params.ownerEmails.map((ownerEmail) => normalizeEmail(ownerEmail))
  if (owners.includes(target)) {
    return {
      allowed: false,
      reason:
        "Email pemilik toko selalu memiliki akses admin dan tidak dapat dicabut dari panel",
    }
  }

  if (target === actor) {
    return {
      allowed: false,
      reason: "Anda tidak dapat mencabut akses admin akun Anda sendiri",
    }
  }

  return { allowed: true }
}
