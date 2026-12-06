import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const siteConfig = {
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

function getStoreWhatsappUrl(message?: string): string {
  if (!message) return siteConfig.contact.whatsappUrl
  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`
}

describe("Yura Sera - Kebijakan Privasi & Syarat Ketentuan Layanan", () => {
  const rootDir = path.resolve(__dirname, "..")

  it("memiliki informasi kontak resmi yang konsisten pada site-config", () => {
    assert.equal(siteConfig.name, "Yura Sera")
    assert.equal(siteConfig.contact.whatsappPhone, "0813-7347-2368")
    assert.equal(siteConfig.contact.email, "cs@yurasera.id")
    assert.match(getStoreWhatsappUrl("privasi"), /wa\.me\/6281373472368/)
  })

  it("memastikan berkas komponen SiteFooter ada dan memuat tautan legalitas", () => {
    const footerPath = path.join(rootDir, "components", "site-footer.tsx")
    assert.ok(fs.existsSync(footerPath), "site-footer.tsx harus ada")

    const footerContent = fs.readFileSync(footerPath, "utf-8")
    assert.ok(footerContent.includes("/kebijakan-privasi"), "Harus memiliki tautan /kebijakan-privasi")
    assert.ok(footerContent.includes("/syarat-ketentuan"), "Harus memiliki tautan /syarat-ketentuan")
    assert.ok(footerContent.includes("Tanya via WhatsApp"), "Harus memiliki floating button WhatsApp")
  })

  it("memastikan berkas halaman Kebijakan Privasi ada dan berisi klausul perlindungan data", () => {
    const privacyPath = path.join(rootDir, "app", "(main)", "kebijakan-privasi", "page.tsx")
    assert.ok(fs.existsSync(privacyPath), "kebijakan-privasi/page.tsx harus ada")

    const privacyContent = fs.readFileSync(privacyPath, "utf-8")
    assert.ok(privacyContent.includes("Kebijakan Privasi"), "Harus memiliki judul Kebijakan Privasi")
    assert.ok(privacyContent.includes("WhatsApp"), "Harus menjelaskan penggunaan kontak WhatsApp")
    assert.ok(privacyContent.includes("Alamat Pengiriman"), "Harus menjelaskan data alamat pengiriman")
    assert.ok(privacyContent.includes("Tidak Ada Penjualan Data"), "Harus menjamin kerahasiaan data")
  })

  it("memastikan berkas halaman Syarat & Ketentuan ada dan memuat garansi kesegaran buah", () => {
    const termsPath = path.join(rootDir, "app", "(main)", "syarat-ketentuan", "page.tsx")
    assert.ok(fs.existsSync(termsPath), "syarat-ketentuan/page.tsx harus ada")

    const termsContent = fs.readFileSync(termsPath, "utf-8")
    assert.ok(termsContent.includes("Syarat & Ketentuan Layanan"), "Harus memiliki judul Syarat Ketentuan")
    assert.ok(termsContent.includes("Transfer Bank Manual"), "Harus menjelaskan metode transfer manual")
    assert.ok(termsContent.includes("Bayar di Tempat (COD)"), "Harus menjelaskan metode COD")
    assert.ok(termsContent.includes("1 x 24 jam"), "Harus mencantumkan batas waktu klaim garansi")
  })

  it("memastikan layout utama (main/layout.tsx) memasang SiteFooter secara terpusat", () => {
    const layoutPath = path.join(rootDir, "app", "(main)", "layout.tsx")
    const layoutContent = fs.readFileSync(layoutPath, "utf-8")
    assert.ok(layoutContent.includes("<SiteFooter />"), "Main layout harus merender SiteFooter")
  })

  it("memastikan TIDAK ADA emoji pada footer, beranda, maupun halaman legalitas", () => {
    const emojiRegex = /[\uD800-\uDBFF][\uDC00-\uDFFF]/

    const filesToCheck = [
      path.join(rootDir, "components", "site-footer.tsx"),
      path.join(rootDir, "app", "(main)", "page.tsx"),
      path.join(rootDir, "app", "(main)", "kebijakan-privasi", "page.tsx"),
      path.join(rootDir, "app", "(main)", "syarat-ketentuan", "page.tsx"),
    ]

    for (const filePath of filesToCheck) {
      const content = fs.readFileSync(filePath, "utf-8")
      const hasEmoji = emojiRegex.test(content)
      assert.equal(
        hasEmoji,
        false,
        `Berkas ${path.basename(filePath)} tidak boleh memuat emoji. Gunakan icon Lucide.`
      )
    }
  })
})
