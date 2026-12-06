import assert from "node:assert/strict"
import { describe, it } from "node:test"

interface ProductFormData {
  nama: string
  kategori: "Buah Lokal" | "Buah Impor" | "Paket Buah"
  harga: number
  satuan: "kg" | "gram" | "buah" | "paket"
  stok: number
  fotoUrl?: string
  deskripsi?: string
}

function validateProductInput(data: ProductFormData): { isValid: boolean; error?: string } {
  if (!data.nama.trim()) {
    return { isValid: false, error: "Nama buah wajib diisi" }
  }
  if (data.harga <= 0 || isNaN(data.harga)) {
    return { isValid: false, error: "Harga buah harus lebih besar dari Rp 0" }
  }
  if (data.stok < 0 || isNaN(data.stok)) {
    return { isValid: false, error: "Stok buah tidak boleh bernilai negatif" }
  }
  const validUnits = ["kg", "gram", "buah", "paket"]
  if (!validUnits.includes(data.satuan)) {
    return { isValid: false, error: "Satuan jual tidak didukung" }
  }
  return { isValid: true }
}

function getStockBadgeStatus(stok: number): "HABIS" | "MENIPIS" | "AMAN" {
  if (stok <= 0) return "HABIS"
  if (stok < 5) return "MENIPIS"
  return "AMAN"
}

function toggleSoftDelete(currentStatus: boolean): boolean {
  return !currentStatus
}

describe("Yura Sera - Product Management & Validation Unit Tests", () => {
  it("menolak penyimpanan produk bila nama buah hanya spasi kosong", () => {
    const res = validateProductInput({
      nama: "   ",
      kategori: "Buah Lokal",
      harga: 30000,
      satuan: "kg",
      stok: 10,
    })
    assert.equal(res.isValid, false)
    assert.equal(res.error, "Nama buah wajib diisi")
  })

  it("menolak penyimpanan produk bila harga nol atau negatif", () => {
    const zeroPrice = validateProductInput({
      nama: "Alpukat Mentega",
      kategori: "Buah Lokal",
      harga: 0,
      satuan: "kg",
      stok: 10,
    })
    assert.equal(zeroPrice.isValid, false)
    assert.equal(zeroPrice.error, "Harga buah harus lebih besar dari Rp 0")

    const negativePrice = validateProductInput({
      nama: "Alpukat Mentega",
      kategori: "Buah Lokal",
      harga: -15000,
      satuan: "kg",
      stok: 10,
    })
    assert.equal(negativePrice.isValid, false)
  })

  it("menolak penyimpanan produk bila kuantitas stok awal negatif", () => {
    const res = validateProductInput({
      nama: "Jeruk Medan",
      kategori: "Buah Lokal",
      harga: 25000,
      satuan: "kg",
      stok: -3,
    })
    assert.equal(res.isValid, false)
    assert.equal(res.error, "Stok buah tidak boleh bernilai negatif")
  })

  it("menerima data produk lengkap dengan seluruh variasi satuan resmi", () => {
    const units: Array<"kg" | "gram" | "buah" | "paket"> = ["kg", "gram", "buah", "paket"]
    for (const satuan of units) {
      const res = validateProductInput({
        nama: "Apel Fuji",
        kategori: "Buah Impor",
        harga: 45000,
        satuan,
        stok: 15,
      })
      assert.equal(res.isValid, true)
    }
  })

  it("mengidentifikasi indikator visual status stok dengan benar (< 5 menipis, 0 habis)", () => {
    assert.equal(getStockBadgeStatus(0), "HABIS")
    assert.equal(getStockBadgeStatus(1), "MENIPIS")
    assert.equal(getStockBadgeStatus(4), "MENIPIS")
    assert.equal(getStockBadgeStatus(5), "AMAN")
    assert.equal(getStockBadgeStatus(50), "AMAN")
  })

  it("mengubah status aktif secara aman (soft delete) tanpa menghapus data", () => {
    let isActive = true
    isActive = toggleSoftDelete(isActive)
    assert.equal(isActive, false) // diarsipkan
    isActive = toggleSoftDelete(isActive)
    assert.equal(isActive, true) // diaktifkan kembali
  })
})
