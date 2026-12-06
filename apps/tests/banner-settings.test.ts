import assert from "node:assert/strict"
import { describe, it } from "node:test"

export const DEFAULT_HERO_BANNER =
  "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=85"

/**
 * Validasi format tautan atau berkas foto banner hero
 */
export function validateBannerImageFormat(url: string): { valid: boolean; error?: string } {
  const trimmed = url.trim()
  if (!trimmed) {
    return { valid: false, error: "Foto banner tidak boleh kosong" }
  }
  if (
    !trimmed.startsWith("data:image/") &&
    !trimmed.startsWith("http://") &&
    !trimmed.startsWith("https://")
  ) {
    return {
      valid: false,
      error: "Format foto tidak valid. Gunakan file gambar atau tautan URL yang sah.",
    }
  }
  return { valid: true }
}

/**
 * Logika penentuan foto banner aktif pada beranda
 */
export function resolveActiveHeroBanner(customBanner?: string | null): string {
  if (customBanner && customBanner.trim().length > 0) {
    return customBanner.trim()
  }
  return DEFAULT_HERO_BANNER
}

/**
 * Kalkulasi dimensi rasio foto hero agar tidak melampaui batas maksimal 1400x900
 */
export function calculateBannerDimensions(
  originalWidth: number,
  originalHeight: number,
  maxWidth = 1400,
  maxHeight = 900
): { width: number; height: number } {
  let width = originalWidth
  let height = originalHeight

  if (width > maxWidth) {
    height = Math.round((height * maxWidth) / width)
    width = maxWidth
  }
  if (height > maxHeight) {
    width = Math.round((width * maxHeight) / height)
    height = maxHeight
  }

  return { width, height }
}

describe("Fitur Banner Hero Beranda Toko Yura Sera", () => {
  it("menerima URL gambar valid (http:// dan https://)", () => {
    const resHttps = validateBannerImageFormat("https://images.unsplash.com/photo-fruits?q=80")
    assert.equal(resHttps.valid, true)

    const resHttp = validateBannerImageFormat("http://cdn.example.com/banner.jpg")
    assert.equal(resHttp.valid, true)
  })

  it("menerima data gambar base64 hasil unggahan perangkat ponsel / komputer", () => {
    const resBase64 = validateBannerImageFormat(
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBD..."
    )
    assert.equal(resBase64.valid, true)

    const resPng = validateBannerImageFormat(
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCA..."
    )
    assert.equal(resPng.valid, true)
  })

  it("menolak input gambar yang kosong atau hanya spasi", () => {
    const res = validateBannerImageFormat("   ")
    assert.equal(res.valid, false)
    assert.equal(res.error, "Foto banner tidak boleh kosong")
  })

  it("menolak format URL yang tidak sah atau skema berbahaya", () => {
    const res = validateBannerImageFormat("javascript:alert(1)")
    assert.equal(res.valid, false)
    assert.ok(res.error?.includes("Format foto tidak valid"))
  })

  it("menggunakan foto bawaan standar jika belum ada banner kustom yang diunggah", () => {
    const bannerNull = resolveActiveHeroBanner(null)
    assert.equal(bannerNull, DEFAULT_HERO_BANNER)

    const bannerUndefined = resolveActiveHeroBanner(undefined)
    assert.equal(bannerUndefined, DEFAULT_HERO_BANNER)

    const bannerEmpty = resolveActiveHeroBanner("")
    assert.equal(bannerEmpty, DEFAULT_HERO_BANNER)
  })

  it("menggunakan foto kustom jika admin telah mengunggah banner baru", () => {
    const custom = "https://cdn.yurasera.id/promo-musim-mangga.webp"
    const active = resolveActiveHeroBanner(custom)
    assert.equal(active, custom)
  })

  it("menghitung proporsi gambar kamera resolusi tinggi agar tidak melebihi batas memori", () => {
    // Foto kamera smartphone 4000x3000
    const dims = calculateBannerDimensions(4000, 3000, 1400, 900)
    assert.ok(dims.width <= 1400, "Lebar tidak boleh melebihi 1400px")
    assert.ok(dims.height <= 900, "Tinggi tidak boleh melebihi 900px")
    // Mempertahankan aspek rasio 4:3
    assert.equal(dims.width, 1200)
    assert.equal(dims.height, 900)
  })
})
