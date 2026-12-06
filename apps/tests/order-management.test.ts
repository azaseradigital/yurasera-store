import assert from "node:assert/strict"
import { describe, it } from "node:test"

function cleanPhoneForWhatsApp(phone: string): string {
  let cleaned = phone.replace(/[^0-9]/g, "")
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1)
  }
  return cleaned
}

function generateAdminWhatsAppMessage(
  nama: string,
  nomorPesanan: string,
  total: number,
  alamat: string
): string {
  const formattedTotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(total)

  return `Halo Kak ${nama}, kami dari Toko Buah Yura Sera ingin mengonfirmasi pesanan Anda:\nNomor Pesanan: ${nomorPesanan}\nTotal Belanja: ${formattedTotal}\nAlamat: ${alamat}`
}

function calculateOrderTotal(subtotal: number, ongkosKirim: number): number {
  if (ongkosKirim < 0) {
    throw new Error("Ongkos kirim tidak boleh bernilai negatif")
  }
  return subtotal + ongkosKirim
}

function countPendingOrders(orders: Array<{ statusPesanan: string }>): number {
  return orders.filter((o) => o.statusPesanan === "MENUNGGU_KONFIRMASI").length
}

describe("Yura Sera - Admin Order Management Unit Tests", () => {
  it("membersihkan dan memformat nomor telepon Indonesia untuk tautan WhatsApp internasional", () => {
    assert.equal(cleanPhoneForWhatsApp("081234567890"), "6281234567890")
    assert.equal(cleanPhoneForWhatsApp("+6281234567890"), "6281234567890")
    assert.equal(cleanPhoneForWhatsApp("62812-3456-7890"), "6281234567890")
    assert.equal(cleanPhoneForWhatsApp("0857 1234 5678"), "6285712345678")
  })

  it("menyusun pesan konfirmasi WhatsApp admin dengan nomor pesanan dan nama yang tepat", () => {
    const msg = generateAdminWhatsAppMessage(
      "Siti Rahmawati",
      "YS-20261024-0012",
      120000,
      "Jl. Melati No. 15"
    )
    assert.match(msg, /Siti Rahmawati/)
    assert.match(msg, /YS-20261024-0012/)
    assert.match(msg, /120\.000/)
    assert.match(msg, /Jl\. Melati No\. 15/)
  })

  it("menghitung total pembayaran dengan penambahan ongkos kirim secara akurat", () => {
    const subtotal = 85000
    const ongkir = 15000
    const total = calculateOrderTotal(subtotal, ongkir)
    assert.equal(total, 100000)
  })

  it("menolak nilai ongkos kirim yang bernilai negatif", () => {
    assert.throws(
      () => {
        calculateOrderTotal(50000, -10000)
      },
      {
        name: "Error",
        message: "Ongkos kirim tidak boleh bernilai negatif",
      }
    )
  })

  it("menghitung jumlah pesanan yang membutuhkan tindakan mendesak (Menunggu Konfirmasi)", () => {
    const sampleOrders = [
      { statusPesanan: "MENUNGGU_KONFIRMASI" },
      { statusPesanan: "DIPROSES" },
      { statusPesanan: "MENUNGGU_KONFIRMASI" },
      { statusPesanan: "SELESAI" },
    ]
    const pendingCount = countPendingOrders(sampleOrders)
    assert.equal(pendingCount, 2)
  })
})
