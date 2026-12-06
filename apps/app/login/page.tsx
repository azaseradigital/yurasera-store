import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { AuthForm } from "@/components/auth-form"
import { isAuthenticated } from "@/lib/auth-server"

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/")

  const credentialsEnabled =
    process.env.NEXT_PUBLIC_EMAIL_PASSWORD_AUTH_ENABLED === "true" ||
    process.env.E2E_EMAIL_PASSWORD_AUTH_ENABLED === "true"
  const googleEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED !== "false"

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#FAF9F5] sm:p-4">
      <div className="relative flex min-h-[860px] w-full max-w-[440px] flex-col overflow-hidden bg-[#17603B] shadow-[0_20px_40px_rgba(0,0,0,0.15)] sm:min-h-0 sm:rounded-[32px]">
        {/* Dekorasi lingkaran oranye sitrus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-[170px] rounded-full bg-[#F2A33A] opacity-95"
          style={{ top: "70px", right: "-50px" }}
        />
        {/* Dekorasi lingkaran limau segar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-[74px] rounded-full bg-[#C5E063]"
          style={{ top: "170px", right: "80px" }}
        />

        {/* Header Hero Atas */}
        <div className="relative z-10 px-7 pt-8 pb-6">
          <Link
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
            href="/"
          >
            <ArrowLeftIcon className="size-[18px]" />
            Katalog toko
          </Link>

          <div className="mt-[18px] max-w-[280px]">
            <div className="text-[15px] font-bold tracking-[0.02em] text-[#C5E063]">
              Yura Sera
            </div>
            <h1 className="mt-1.5 text-[32px] font-extrabold leading-[1.15] text-white">
              Masuk dan lanjut belanja
            </h1>
            <p className="mt-2.5 text-[15px] leading-[1.5] text-[#D9EEDD]">
              Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun.
            </p>
          </div>
        </div>

        {/* Lembar Formulir Putih Krem Bawah */}
        <div className="relative flex flex-1 flex-col gap-5 rounded-t-[28px] bg-[#FFFDF8] px-7 py-8">
          <AuthForm
            credentialsEnabled={credentialsEnabled}
            googleEnabled={googleEnabled}
            mode="login"
            variant="sheet"
          />

          <p className="mt-auto pt-2 text-center text-[15px] text-[#3C4B41]">
            Belum punya akun?{" "}
            <Link
              className="font-bold text-[#17603B] underline-offset-4 hover:underline"
              href="/signup"
            >
              Daftar gratis
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
