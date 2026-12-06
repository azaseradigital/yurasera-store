/**
 * Helper utilitas penanganan nomor telepon Indonesia dan tautan WhatsApp.
 */

/**
 * Membersihkan karakter non-digit dan menormalkan prefix internasional ke format lokal '08'.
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
 * Memformat nomor telepon untuk tautan direct chat WhatsApp internasional (wa.me).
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
 * Format nomor telepon untuk tampilan rapi yang mudah dibaca:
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
