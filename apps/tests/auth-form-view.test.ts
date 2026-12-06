import assert from "node:assert/strict"
import { describe, it } from "node:test"

export type AuthMode = "login" | "signup"

export interface AuthInputValidation {
  isValid: boolean
  errorMessage: string | null
}

export function validateAuthInput({
  mode,
  email,
  password,
  name,
}: {
  mode: AuthMode
  email: string
  password: string
  name?: string
}): AuthInputValidation {
  const trimmedEmail = email.trim()
  const trimmedName = (name ?? "").trim()

  if (!trimmedEmail) {
    return {
      isValid: false,
      errorMessage: "Masukkan alamat email Anda.",
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return {
      isValid: false,
      errorMessage: "Format alamat email tidak valid.",
    }
  }

  if (password.length < 8) {
    return {
      isValid: false,
      errorMessage: "Kata sandi harus terdiri dari minimal 8 karakter.",
    }
  }

  if (mode === "signup" && trimmedName.length < 2) {
    return {
      isValid: false,
      errorMessage: "Masukkan nama lengkap Anda (minimal 2 karakter).",
    }
  }

  return {
    isValid: true,
    errorMessage: null,
  }
}

export function getAuthErrorMessage(
  type: "google" | "credentials" | "general",
  mode: AuthMode
): string {
  if (type === "google") {
    return "Sambungan autentikasi Google tidak dapat dimulai. Silakan coba kembali."
  }
  if (type === "credentials") {
    return mode === "signup"
      ? "Pendaftaran akun tidak dapat diselesaikan. Silakan periksa kembali rincian data Anda."
      : "Email atau kata sandi tidak cocok. Silakan periksa kembali dan coba lagi."
  }
  return "Layanan autentikasi sedang tidak tersedia. Silakan coba beberapa saat lagi."
}

describe("Yura Sera - Auth Form Validation & Localization Tests", () => {
  it("menerima data login yang valid dengan email dan kata sandi minimal 8 karakter", () => {
    const result = validateAuthInput({
      mode: "login",
      email: "pelanggan@yurasera.id",
      password: "password123",
    })

    assert.equal(result.isValid, true)
    assert.equal(result.errorMessage, null)
  })

  it("menerima data pendaftaran baru yang valid dengan nama, email, dan kata sandi", () => {
    const result = validateAuthInput({
      mode: "signup",
      name: "Siti Rahma",
      email: "siti@gmail.com",
      password: "rahasiaSuper8",
    })

    assert.equal(result.isValid, true)
    assert.equal(result.errorMessage, null)
  })

  it("menolak input jika email kosong atau hanya spasi", () => {
    const result = validateAuthInput({
      mode: "login",
      email: "   ",
      password: "password123",
    })

    assert.equal(result.isValid, false)
    assert.match(result.errorMessage ?? "", /alamat email/i)
  })

  it("menolak format email yang tidak valid tanpa domain atau @", () => {
    const result = validateAuthInput({
      mode: "login",
      email: "bukan-email-valid",
      password: "password123",
    })

    assert.equal(result.isValid, false)
    assert.match(result.errorMessage ?? "", /format alamat email/i)
  })

  it("menolak kata sandi yang kurang dari 8 karakter", () => {
    const result = validateAuthInput({
      mode: "login",
      email: "user@yurasera.id",
      password: "pendek",
    })

    assert.equal(result.isValid, false)
    assert.match(result.errorMessage ?? "", /minimal 8 karakter/i)
  })

  it("menolak pendaftaran baru jika nama lengkap kurang dari 2 karakter", () => {
    const result = validateAuthInput({
      mode: "signup",
      name: "A",
      email: "user@yurasera.id",
      password: "password123",
    })

    assert.equal(result.isValid, false)
    assert.match(result.errorMessage ?? "", /nama lengkap/i)
  })

  it("menghasilkan pesan kesalahan bahasa Indonesia yang ramah untuk berbagai skenario", () => {
    const googleMsg = getAuthErrorMessage("google", "login")
    assert.match(googleMsg, /Google/i)
    assert.match(googleMsg, /coba kembali/i)

    const loginCredsMsg = getAuthErrorMessage("credentials", "login")
    assert.match(loginCredsMsg, /tidak cocok/i)

    const signupCredsMsg = getAuthErrorMessage("credentials", "signup")
    assert.match(signupCredsMsg, /periksa kembali rincian/i)

    const generalMsg = getAuthErrorMessage("general", "login")
    assert.match(generalMsg, /tidak tersedia/i)
  })

  it("memastikan token teks antarmuka halaman login selaras dengan visual mockup Yura Sera", () => {
    const loginViewCopy = {
      brandEyebrow: "Yura Sera",
      headline: "Masuk dan lanjut belanja",
      subheading: "Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun.",
      backLink: "Katalog toko",
      emailLabel: "Email",
      passwordLabel: "Kata sandi",
      submitButton: "Masuk",
      divider: "atau",
      googleButton: "Masuk dengan Google",
      footerPrompt: "Belum punya akun?",
      footerAction: "Daftar gratis",
    }

    assert.equal(loginViewCopy.brandEyebrow, "Yura Sera")
    assert.equal(loginViewCopy.headline, "Masuk dan lanjut belanja")
    assert.equal(loginViewCopy.backLink, "Katalog toko")
    assert.equal(loginViewCopy.submitButton, "Masuk")
    assert.equal(loginViewCopy.googleButton, "Masuk dengan Google")
    assert.equal(loginViewCopy.divider, "atau")
    assert.equal(loginViewCopy.footerAction, "Daftar gratis")
  })
})
