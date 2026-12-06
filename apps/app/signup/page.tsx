import Link from "next/link"
import { redirect } from "next/navigation"
import { AppleIcon, ArrowLeftIcon, ShieldCheckIcon } from "lucide-react"

import { AuthForm } from "@/components/auth-form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { isAuthenticated } from "@/lib/auth-server"
import { siteConfig } from "@/lib/site-config"

export default async function SignupPage() {
  if (await isAuthenticated()) redirect("/")

  const credentialsEnabled =
    process.env.NEXT_PUBLIC_EMAIL_PASSWORD_AUTH_ENABLED === "true" ||
    process.env.E2E_EMAIL_PASSWORD_AUTH_ENABLED === "true"
  const googleEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED !== "false"

  const authDescription =
    googleEnabled && credentialsEnabled
      ? "Lanjutkan dengan Google atau buat akun baru dengan email Anda."
      : googleEnabled
        ? "Lanjutkan dengan akun Google untuk membuat akun."
        : "Daftar akun baru dengan email dan kata sandi Anda."

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#F8FAF7] px-4 py-8 sm:py-12">
      <div className="w-full max-w-md space-y-4 sm:space-y-5">
        {/* Navigasi kembali ke beranda toko */}
        <div className="flex items-center justify-start">
          <Link
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-emerald-700"
            href="/"
          >
            <ArrowLeftIcon className="size-3.5" />
            Kembali ke Katalog Toko
          </Link>
        </div>

        {/* Kartu Pendaftaran */}
        <Card className="rounded-2xl border-border/70 bg-card shadow-sm">
          <CardHeader className="space-y-3 pb-4 text-center">
            {/* Logo Buah Segar Yura Sera */}
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
              <AppleIcon className="size-6" />
            </div>

            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Daftar Akun Baru
              </CardTitle>
              <p className="text-xs font-medium text-emerald-700">
                Bergabung dengan {siteConfig.name}
              </p>
            </div>

            <CardDescription className="text-xs text-muted-foreground sm:text-sm">
              {authDescription}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <AuthForm
              credentialsEnabled={credentialsEnabled}
              googleEnabled={googleEnabled}
              mode="signup"
            />

            <div className="border-t border-border/60 pt-4 text-center">
              <p className="text-xs text-muted-foreground">
                Sudah memiliki akun?{" "}
                <Link
                  className="font-semibold text-emerald-700 underline-offset-4 hover:underline"
                  href="/login"
                >
                  Masuk sekarang
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Catatan Jaminan Transaksi & Privasi */}
        <div className="flex items-center justify-center gap-2 text-center text-[11px] text-muted-foreground">
          <ShieldCheckIcon className="size-3.5 text-emerald-600" />
          <span>Transaksi aman dan privasi terlindungi di {siteConfig.name}</span>
        </div>
      </div>
    </main>
  )
}
