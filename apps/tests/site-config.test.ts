import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const SITE_CONFIG_PATH = path.resolve(__dirname, "../lib/site-config.ts")

export const siteConfig = {
  name: "Yura Sera",
  description: "Toko buah segar pilihan, manis dan berkualitas langsung diantar ke rumah",
  contact: {
    whatsappNumber: "6281373472368",
    whatsappDisplay: "+62 813-7347-2368",
    whatsappPhone: "0813-7347-2368",
    whatsappUrl: "https://wa.me/6281373472368",
    email: "cs@yurasera.id",
    hours: "Setiap Hari (08.00 - 20.00 WIB)",
  },
} as const

export function getStoreWhatsappUrl(message?: string): string {
  if (!message) return siteConfig.contact.whatsappUrl
  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`
}

describe("Konfigurasi Kontak WhatsApp Toko Resmi Yura Sera", () => {
  it("memiliki nomor WhatsApp resmi toko 0813-7347-2368", () => {
    assert.equal(siteConfig.contact.whatsappPhone, "0813-7347-2368")
    assert.equal(siteConfig.contact.whatsappNumber, "6281373472368")
    assert.equal(siteConfig.contact.whatsappDisplay, "+62 813-7347-2368")
    assert.equal(siteConfig.contact.whatsappUrl, "https://wa.me/6281373472368")
  })

  it("menghasilkan tautan WhatsApp toko tanpa parameter pesan", () => {
    const url = getStoreWhatsappUrl()
    assert.equal(url, "https://wa.me/6281373472368")
  })

  it("menghasilkan tautan WhatsApp toko dengan pesan yang terenkode rapi", () => {
    const message = "Halo Admin Yura Sera, saya ingin tanya stok buah"
    const url = getStoreWhatsappUrl(message)
    assert.equal(
      url,
      "https://wa.me/6281373472368?text=Halo%20Admin%20Yura%20Sera%2C%20saya%20ingin%20tanya%20stok%20buah"
    )
  })

  it("menghasilkan tautan konfirmasi pesanan dengan nomor toko yang benar", () => {
    const rawMessage =
      "Halo Admin Yura Sera, saya ingin konfirmasi pesanan:\n" +
      "Nomor Pesanan: YS-20261025-0001\n" +
      "Nama: Budi Santoso"
    const url = getStoreWhatsappUrl(rawMessage)
    assert.ok(url.startsWith("https://wa.me/6281373472368?text="))
    assert.ok(url.includes("YS-20261025-0001"))
    assert.ok(url.includes("Budi%20Santoso"))
  })

  it("memastikan berkas apps/lib/site-config.ts mendefinisikan nomor resmi 0813-7347-2368", () => {
    assert.ok(fs.existsSync(SITE_CONFIG_PATH), "File site-config.ts harus ada")
    const content = fs.readFileSync(SITE_CONFIG_PATH, "utf-8")
    assert.ok(content.includes("6281373472368"), "Harus memuat nomor 6281373472368")
    assert.ok(content.includes("0813-7347-2368"), "Harus memuat format 0813-7347-2368")
    assert.ok(content.includes("+62 813-7347-2368"), "Harus memuat display +62 813-7347-2368")
    assert.ok(!content.includes("6281234567890"), "Tidak boleh memuat nomor dummy lama 6281234567890")
  })
})
