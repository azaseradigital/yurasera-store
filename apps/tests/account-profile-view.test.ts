import assert from "node:assert/strict"
import { describe, it } from "node:test"

/**
 * Logika helper untuk format data tampilan profil pengguna pada halaman /account
 */
export function formatUserInitials(name?: string | null): string {
  if (!name || !name.trim()) return "YS"
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function resolveProfileBadge(role: "admin" | "customer") {
  return role === "admin"
    ? { label: "Admin Toko", accessLabel: "Administrator Penuh", badgeVariant: "default" as const }
    : { label: "Konsumen Toko", accessLabel: "Pelanggan Belanja", badgeVariant: "secondary" as const }
}

export function normalizeIndonesianPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.startsWith("62")) {
    cleaned = "0" + cleaned.slice(2)
  }
  return cleaned
}

export function isValidIndonesianPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.length < 10 || cleaned.length > 15) {
    return false
  }
  return cleaned.startsWith("08") || cleaned.startsWith("628")
}

export function formatPhoneForWhatsAppLink(phone: string): string {
  let cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1)
  }
  return cleaned
}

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

describe("Yura Sera - Account Profile View Helper Tests", () => {
  it("menghasilkan inisial pengguna dengan benar dari nama lengkap", () => {
    assert.equal(formatUserInitials("Budi Santoso"), "BS")
    assert.equal(formatUserInitials("Siti"), "SI")
    assert.equal(formatUserInitials("Ahmad Dani Pratama"), "AD")
  })

  it("memberikan inisial default YS jika nama kosong atau hanya spasi", () => {
    assert.equal(formatUserInitials(""), "YS")
    assert.equal(formatUserInitials("   "), "YS")
    assert.equal(formatUserInitials(null), "YS")
    assert.equal(formatUserInitials(undefined), "YS")
  })

  it("menentukan label peran dan hak akses sistem dengan tepat untuk admin", () => {
    const adminBadge = resolveProfileBadge("admin")
    assert.equal(adminBadge.label, "Admin Toko")
    assert.equal(adminBadge.accessLabel, "Administrator Penuh")
    assert.equal(adminBadge.badgeVariant, "default")
  })

  it("menentukan label peran dan hak akses sistem dengan tepat untuk konsumen", () => {
    const customerBadge = resolveProfileBadge("customer")
    assert.equal(customerBadge.label, "Konsumen Toko")
    assert.equal(customerBadge.accessLabel, "Pelanggan Belanja")
    assert.equal(customerBadge.badgeVariant, "secondary")
  })

  it("menormalkan nomor telepon Indonesia dari berbagai format input ke awalan 08", () => {
    assert.equal(normalizeIndonesianPhoneNumber("081234567890"), "081234567890")
    assert.equal(normalizeIndonesianPhoneNumber("+6281234567890"), "081234567890")
    assert.equal(normalizeIndonesianPhoneNumber("62812-3456-7890"), "081234567890")
    assert.equal(normalizeIndonesianPhoneNumber("0857 1234 5678"), "085712345678")
  })

  it("memvalidasi nomor telepon Indonesia sesuai aturan prefix 08/628 dan panjang 10-15 digit", () => {
    assert.equal(isValidIndonesianPhoneNumber("081234567890"), true)
    assert.equal(isValidIndonesianPhoneNumber("+6281234567890"), true)
    assert.equal(isValidIndonesianPhoneNumber("6281234567890"), true)
    assert.equal(isValidIndonesianPhoneNumber("0812345"), false) // terlalu pendek (7 digit)
    assert.equal(isValidIndonesianPhoneNumber("08123456789012345"), false) // terlalu panjang (17 digit)
    assert.equal(isValidIndonesianPhoneNumber("02112345678"), false) // telepon rumah / non-08/628
    assert.equal(isValidIndonesianPhoneNumber("abcdefghijk"), false) // non-angka
  })

  it("memformat nomor WhatsApp untuk tampilan pengguna dan tautan wa.me", () => {
    assert.equal(formatPhoneNumberForDisplay("081234567890"), "0812-3456-7890")
    assert.equal(formatPhoneNumberForDisplay("+6281234567890"), "0812-3456-7890")
    assert.equal(formatPhoneForWhatsAppLink("081234567890"), "6281234567890")
    assert.equal(formatPhoneForWhatsAppLink("+6281234567890"), "6281234567890")
  })
})
