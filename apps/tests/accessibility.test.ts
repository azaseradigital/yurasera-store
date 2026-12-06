import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

describe("Yura Sera - WCAG AA & ARIA Accessibility Invariants", () => {
  const rootDir = path.resolve(__dirname, "..")

  it("memastikan tombol tambah ke keranjang pada ProductCard memiliki aria-label yang memuat nama produk", () => {
    const cardPath = path.join(rootDir, "components", "product-card.tsx")
    const content = fs.readFileSync(cardPath, "utf-8")
    assert.ok(
      content.includes('aria-label={isOutOfStock ? `${product.nama} stok habis` : `Tambah ${product.nama} ke keranjang`}'),
      "ProductCard harus memiliki aria-label dinamis dengan nama produk"
    )
  })

  it("memastikan formulir checkout menerapkan grup radio ARIA dan relasi pesan galat (aria-invalid & role alert)", () => {
    const checkoutPath = path.join(rootDir, "app", "(main)", "checkout", "page.tsx")
    const content = fs.readFileSync(checkoutPath, "utf-8")

    assert.ok(content.includes('role="radiogroup"'), "Pilihan metode bayar harus memiliki role radiogroup")
    assert.ok(content.includes('role="radio"'), "Opsi pembayaran harus memiliki role radio")
    assert.ok(content.includes("aria-checked="), "Opsi pembayaran harus memiliki aria-checked")
    assert.ok(content.includes("aria-invalid="), "Input checkout harus memiliki aria-invalid dinamis")
    assert.ok(content.includes('role="alert"'), "Pesan galat validasi formulir harus memiliki role alert")
    assert.ok(content.includes("aria-describedby="), "Input checkout harus merujuk ke pesan error atau helper")
  })

  it("memastikan halaman pelacakan pesanan memiliki aria-label pada input dan role alert saat terjadi galat", () => {
    const trackingPath = path.join(rootDir, "app", "(main)", "pesanan", "page.tsx")
    const content = fs.readFileSync(trackingPath, "utf-8")

    assert.ok(content.includes('aria-label="Nomor pesanan"'), "Input pelacakan harus memiliki aria-label")
    assert.ok(content.includes('role="alert"'), "Pesan galat pelacakan harus memiliki role alert")
    assert.ok(content.includes("aria-invalid="), "Input pelacakan harus memiliki aria-invalid")
  })

  it("memastikan halaman rincian pelacakan pesanan menyediakan aria-label pada form pencarian alternatif", () => {
    const detailTrackingPath = path.join(rootDir, "app", "(main)", "pesanan", "[nomorPesanan]", "page.tsx")
    const content = fs.readFileSync(detailTrackingPath, "utf-8")

    assert.ok(content.includes('aria-label="Nomor pesanan"'), "Input pencarian lain harus memiliki aria-label")
    assert.ok(content.includes('aria-label="Cari nomor pesanan"'), "Tombol pencarian lain harus memiliki aria-label")
  })

  it("memastikan tombol aksi tabel admin (Simpan, Batal, Ubah, Arsip, Rincian) memiliki aria-label yang lengkap", () => {
    const adminProductPath = path.join(rootDir, "app", "admin", "produk", "page.tsx")
    const adminProductContent = fs.readFileSync(adminProductPath, "utf-8")

    assert.ok(adminProductContent.includes('aria-label="Simpan stok"'), "Tombol simpan stok harus memiliki aria-label")
    assert.ok(adminProductContent.includes('aria-label="Batal ubah stok"'), "Tombol batal stok harus memiliki aria-label")
    assert.ok(adminProductContent.includes("aria-label={`Ubah data ${p.nama}`}"), "Tombol ubah produk harus memiliki aria-label")

    const adminOrderPath = path.join(rootDir, "app", "admin", "pesanan", "page.tsx")
    const adminOrderContent = fs.readFileSync(adminOrderPath, "utf-8")
    assert.ok(adminOrderContent.includes("aria-label={`Rincian pesanan ${order.nomorPesanan}`}"), "Tombol rincian pesanan harus memiliki aria-label")
  })

  it("memastikan tombol melayang WhatsApp memiliki aria-label dan status focus yang jelas", () => {
    const footerPath = path.join(rootDir, "components", "site-footer.tsx")
    const content = fs.readFileSync(footerPath, "utf-8")
    assert.ok(content.includes('aria-label="Tanya Buah via WhatsApp"'), "Floating WA button harus memiliki aria-label")
    assert.ok(content.includes("focus:outline-hidden"), "Floating WA button harus memiliki styling fokus")
  })
})
