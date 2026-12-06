import assert from "node:assert/strict"
import { describe, it } from "node:test"

// Mock tipe data dan fungsi kalkulasi keranjang belanja
interface CartItem {
  productId: string
  nama: string
  harga: number
  satuan: "kg" | "gram" | "buah" | "paket"
  kuantitas: number
  stokMax: number
}

function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.harga * item.kuantitas, 0)
}

function validateAndAdjustQuantity(currentQty: number, change: number, stokMax: number): number {
  const desired = currentQty + change
  if (desired <= 0) return 0
  return Math.min(desired, stokMax)
}

function formatNomorPesanan(date: Date, randomNum: number): string {
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "")
  const padded = String(randomNum).padStart(4, "0")
  return `YS-${dateStr}-${padded}`
}

function generateWhatsAppMessage(nomorPesanan: string, nama: string, total: number): string {
  const formattedTotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(total)
  return `Halo Admin Yura Sera, saya ingin konfirmasi pesanan:\nNomor Pesanan: ${nomorPesanan}\nNama: ${nama}\nTotal Belanja: ${formattedTotal} (belum termasuk ongkir)`
}

describe("Yura Sera - Business Logic Unit Tests", () => {
  it("menghitung subtotal keranjang belanja dengan tepat untuk berbagai satuan", () => {
    const items: CartItem[] = [
      { productId: "p1", nama: "Mangga Harum Manis", harga: 32000, satuan: "kg", kuantitas: 2, stokMax: 10 },
      { productId: "p2", nama: "Paket Buah Sehat", harga: 125000, satuan: "paket", kuantitas: 1, stokMax: 5 },
    ]
    const subtotal = calculateSubtotal(items)
    assert.equal(subtotal, 32000 * 2 + 125000 * 1) // 189.000
  })

  it("mencegah penambahan kuantitas yang melebihi batas stok maksimal", () => {
    const stokMax = 5
    let qty = 4
    // Tambah 2 item (total 6), harus tertahan di 5
    qty = validateAndAdjustQuantity(qty, 2, stokMax)
    assert.equal(qty, 5)

    // Coba tambah lagi saat sudah di batas maksimal
    qty = validateAndAdjustQuantity(qty, 1, stokMax)
    assert.equal(qty, 5)
  })

  it("menurunkan kuantitas dan menangani nilai minimum 0 untuk penghapusan item", () => {
    const stokMax = 10
    let qty = 2
    qty = validateAndAdjustQuantity(qty, -1, stokMax)
    assert.equal(qty, 1)

    qty = validateAndAdjustQuantity(qty, -2, stokMax)
    assert.equal(qty, 0) // tanda item siap dihapus dari keranjang
  })

  it("menghasilkan format nomor pesanan resmi YS-YYYYMMDD-XXXX secara konsisten", () => {
    const testDate = new Date("2026-10-24T12:00:00Z")
    const orderNumber = formatNomorPesanan(testDate, 1024)
    assert.equal(orderNumber, "YS-20261024-1024")
    assert.match(orderNumber, /^YS-\d{8}-\d{4}$/)
  })

  it("menyusun draf pesan WhatsApp konfirmasi belanja dengan format yang benar", () => {
    const msg = generateWhatsAppMessage("YS-20261024-1024", "Budi Santoso", 189000)
    assert.match(msg, /Halo Admin Yura Sera/)
    assert.match(msg, /YS-20261024-1024/)
    assert.match(msg, /Budi Santoso/)
    assert.match(msg, /189\.000/)
  })
})
