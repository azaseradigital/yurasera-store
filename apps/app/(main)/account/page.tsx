import Link from "next/link"
import { redirect } from "next/navigation"
import {
  ShieldCheckIcon,
  UserCheckIcon,
  StoreIcon,
  ShoppingBagIcon,
  ArrowRightIcon,
  AlertTriangleIcon,
  PackageCheckIcon,
  FileTextIcon,
  MessageCircleIcon,
  PackageSearchIcon,
  ShoppingCartIcon,
  ClockIcon,
  CheckCircle2Icon,
  MailIcon,
  UserIcon,
} from "lucide-react"

import { isAuthenticated, fetchAuthQuery } from "@/lib/auth-server"
import { api } from "@/convex/_generated/api"
import { siteConfig, getStoreWhatsappUrl } from "@/lib/site-config"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { AccountSignOutButton } from "@/components/account-sign-out"
import { AccountWhatsappSection } from "@/components/account-whatsapp-form"
import { cn } from "@/lib/utils"

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  if (!(await isAuthenticated())) redirect("/login")

  const currentUser = await fetchAuthQuery(api.auth.public.queries.getCurrentUser)
  const params = await searchParams
  const isUnauthorizedAdmin = params.error === "unauthorized_admin"
  const isAdmin = currentUser?.role === "admin"

  const userName = currentUser?.name || (isAdmin ? "Admin Yura Sera" : "Pelanggan Yura Sera")
  const userEmail = currentUser?.email || "-"
  const userInitials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6 sm:py-8 lg:px-6">
      {/* Peringatan jika bukan admin mencoba mengakses panel admin */}
      {isUnauthorizedAdmin && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50/90 p-4 text-amber-900 shadow-xs dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1 text-sm">
            <p className="font-semibold">Akses Terbatas: Khusus Pengelola Toko</p>
            <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
              Panel Pengelola Toko hanya dapat diakses oleh akun pengelola yang telah terdaftar.
              Akun Anda saat ini terdaftar sebagai <strong>Konsumen Toko</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Kartu Profil Utama & Identitas Pengguna */}
      <Card className="rounded-2xl border-border/70 shadow-xs">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="size-14 ring-2 ring-emerald-500/20 sm:size-16">
                <AvatarFallback className="bg-emerald-100 text-lg font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                  {userInitials || "YS"}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl truncate">
                    {userName}
                  </h1>
                  {isAdmin ? (
                    <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1 py-0.5 px-2.5 text-xs font-medium">
                      <ShieldCheckIcon className="h-3.5 w-3.5" />
                      Admin Toko
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="gap-1 py-0.5 px-2.5 text-xs font-medium">
                      <UserCheckIcon className="h-3.5 w-3.5" />
                      Konsumen Toko
                    </Badge>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  {userEmail}
                </p>
              </div>
            </div>

            <div className="pt-2 sm:pt-0">
              <AccountSignOutButton />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ringkasan Detail Akun */}
      <Card className="rounded-2xl border-border/70 shadow-xs">
        <CardHeader className="p-5 pb-3 sm:p-6 sm:pb-3">
          <CardTitle className="text-base font-semibold">Informasi Akun</CardTitle>
          <CardDescription className="text-xs">
            Data identitas yang terdaftar pada sistem {siteConfig.name}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-5 pt-0 sm:p-6 sm:pt-0">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
            <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-3.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <UserIcon className="size-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Nama Pengguna</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground truncate">{userName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-3.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <MailIcon className="size-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Alamat Email</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground truncate">{userEmail}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-3.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <CheckCircle2Icon className="size-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Status Akun</p>
                <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  Aktif & Terverifikasi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-3.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <ShieldCheckIcon className="size-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Hak Akses Sistem</p>
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  {isAdmin ? "Administrator Penuh" : "Pelanggan Belanja"}
                </p>
              </div>
            </div>
          </div>

          {/* Kolom Kontak WhatsApp Pengguna */}
          <div className="pt-3">
            <AccountWhatsappSection initialWhatsapp={currentUser?.nomorWhatsapp ?? null} />
          </div>
        </CardContent>
      </Card>

      {/* Bagian Khusus: Admin vs Konsumen */}
      {isAdmin ? (
        /* Panel Khusus Administrator */
        <Card className="rounded-2xl border-emerald-200/80 bg-emerald-50/40 shadow-xs dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <CardHeader className="p-5 pb-3 sm:p-6 sm:pb-3">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-1">
                <CardTitle className="text-base font-semibold text-emerald-950 dark:text-emerald-200">
                  Panel Manajemen Toko
                </CardTitle>
                <CardDescription className="text-xs text-emerald-800/80 dark:text-emerald-300/80">
                  Kelola katalog buah, pantau stok persediaan, dan verifikasi pesanan masuk
                </CardDescription>
              </div>
              <Link
                href="/admin"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "hidden sm:inline-flex bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                )}
              >
                Buka Panel Admin
                <ArrowRightIcon className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-2 sm:p-6 sm:pt-2 space-y-3">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <Link
                href="/admin"
                className="flex items-center justify-between rounded-xl border border-emerald-200/60 bg-background/90 p-3.5 text-xs font-medium text-foreground transition-all hover:bg-background hover:shadow-xs dark:border-emerald-900/40"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    <StoreIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Katalog Produk</p>
                    <p className="text-[11px] text-muted-foreground">Kelola buah & stok</p>
                  </div>
                </div>
                <ArrowRightIcon className="h-4 w-4 text-muted-foreground" />
              </Link>

              <Link
                href="/admin/pesanan"
                className="flex items-center justify-between rounded-xl border border-emerald-200/60 bg-background/90 p-3.5 text-xs font-medium text-foreground transition-all hover:bg-background hover:shadow-xs dark:border-emerald-900/40"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    <PackageCheckIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Pesanan Masuk</p>
                    <p className="text-[11px] text-muted-foreground">Verifikasi & kirim</p>
                  </div>
                </div>
                <ArrowRightIcon className="h-4 w-4 text-muted-foreground" />
              </Link>

              <Link
                href="/admin/laporan"
                className="flex items-center justify-between rounded-xl border border-emerald-200/60 bg-background/90 p-3.5 text-xs font-medium text-foreground transition-all hover:bg-background hover:shadow-xs dark:border-emerald-900/40"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    <FileTextIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Laporan Omzet</p>
                    <p className="text-[11px] text-muted-foreground">Analisis penjualan</p>
                  </div>
                </div>
                <ArrowRightIcon className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>

            <div className="pt-1 sm:hidden">
              <Link
                href="/admin"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium justify-center"
                )}
              >
                Buka Panel Admin Lengkap
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Pintasan Aktivitas Belanja Konsumen */
        <Card className="rounded-2xl border-border/70 shadow-xs">
          <CardHeader className="p-5 pb-3 sm:p-6 sm:pb-3">
            <CardTitle className="text-base font-semibold">Pintasan Aktivitas Belanja</CardTitle>
            <CardDescription className="text-xs">
              Akses cepat untuk memantau pesanan dan melanjutkan belanja buah segar
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 pt-0 sm:p-6 sm:pt-0">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 pt-2">
              <Link
                href="/pesanan"
                className="group flex items-center justify-between rounded-xl border bg-card p-3.5 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors dark:bg-emerald-950/70 dark:text-emerald-400">
                    <PackageSearchIcon className="size-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-foreground">Lacak Pesanan</p>
                    <p className="text-[11px] text-muted-foreground">Cek nomor pesanan</p>
                  </div>
                </div>
                <ArrowRightIcon className="size-4 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/keranjang"
                className="group flex items-center justify-between rounded-xl border bg-card p-3.5 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors dark:bg-emerald-950/70 dark:text-emerald-400">
                    <ShoppingCartIcon className="size-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-foreground">Keranjang Belanja</p>
                    <p className="text-[11px] text-muted-foreground">Lihat pilihan buah</p>
                  </div>
                </div>
                <ArrowRightIcon className="size-4 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/"
                className="group flex items-center justify-between rounded-xl border bg-card p-3.5 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors dark:bg-emerald-950/70 dark:text-emerald-400">
                    <ShoppingBagIcon className="size-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-foreground">Katalog Buah</p>
                    <p className="text-[11px] text-muted-foreground">Mulai belanja segar</p>
                  </div>
                </div>
                <ArrowRightIcon className="size-4 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pusat Bantuan & Informasi Layanan Toko */}
      <Card className="rounded-2xl border-border/70 shadow-xs">
        <CardHeader className="p-5 pb-3 sm:p-6 sm:pb-3">
          <CardTitle className="text-base font-semibold">Pusat Bantuan & Layanan Pelanggan</CardTitle>
          <CardDescription className="text-xs">
            Butuh bantuan terkait pesanan atau ketersediaan buah? Tim kami siap melayani Anda
          </CardDescription>
        </CardHeader>
        <CardContent className="p-5 pt-0 sm:p-6 sm:pt-0 space-y-4">
          <div className="rounded-xl border border-muted bg-muted/20 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  Layanan Konsumen WhatsApp Yura Sera
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Konsultasikan pesanan khusus, pertanyaan stok buah musiman, atau konfirmasi bukti pembayaran.
                </p>
              </div>
              <a
                href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin bertanya seputar pesanan buah")}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "w-full sm:w-auto shrink-0 border-emerald-600/30 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-500/40 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
                )}
              >
                <MessageCircleIcon className="mr-2 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Chat WhatsApp CS
              </a>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs text-muted-foreground pt-1">
            <div className="flex items-start gap-2.5">
              <ClockIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="font-semibold text-foreground">Jam Layanan Toko</p>
                <p>Setiap Hari: 07.00 - 21.00 WIB</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="font-semibold text-foreground">Jaminan Mutu Buah Segar</p>
                <p>Dipetik langsung dari kebun pilihan dengan standar higienis</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
