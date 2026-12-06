"use client"

import { useState } from "react"
import Link from "next/link"
import { useQuery } from "convex/react"
import {
  PackageIcon,
  ShoppingBagIcon,
  BarChart3Icon,
  StoreIcon,
  ImageIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  ClockIcon,
  SparklesIcon,
  TrendingUpIcon,
  AlertCircleIcon,
  BoxesIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

const ADMIN_MODULES = [
  {
    title: "Kelola Produk Buah",
    description: "Tambah buah segar baru, ubah harga satuan, dan perbarui stok inventaris secara cepat.",
    href: "/admin/produk",
    icon: PackageIcon,
    badgeText: "Inventaris",
    actionLabel: "Buka Manajemen Produk",
  },
  {
    title: "Pesanan Masuk",
    description: "Pantau pesanan baru, konfirmasi bukti pembayaran transfer, dan perbarui status pengiriman.",
    href: "/admin/pesanan",
    icon: ShoppingBagIcon,
    badgeText: "Transaksi",
    actionLabel: "Kelola Pesanan",
  },
  {
    title: "Laporan Penjualan",
    description: "Analisis pendapatan toko, omzet harian/mingguan/bulanan dari pesanan berstatus lunas.",
    href: "/admin/laporan",
    icon: BarChart3Icon,
    badgeText: "Omzet",
    actionLabel: "Lihat Rekapitulasi",
  },
  {
    title: "Banner Beranda",
    description: "Ganti foto display hero buah utama di halaman depan secara mandiri dari HP atau komputer.",
    href: "/admin/banner",
    icon: ImageIcon,
    badgeText: "Tampilan",
    actionLabel: "Kelola Banner",
  },
  {
    title: "Etalase Toko Publik",
    description: "Periksa tampilan katalog buah, keranjang belanja, dan halaman pelacakan dari sisi pembeli.",
    href: "/",
    icon: StoreIcon,
    badgeText: "Toko Utama",
    actionLabel: "Kunjungi Toko",
  },
]

export default function AdminDashboardPage() {
  const [clientNow] = useState<number>(() => Date.now())

  // Data ringkasan analitik dan operasional
  const salesReport = useQuery(api.orders.public.queries.getSalesReport, { now: clientNow })
  const orders = useQuery(api.orders.public.queries.listAdminOrders, {})
  const products = useQuery(api.products.public.queries.listAdminProducts, {})

  const currentDate = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "full",
  }).format(new Date())

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val)

  // Hitung jumlah pesanan mendesak (Menunggu Konfirmasi)
  const pendingCount =
    orders?.filter((o) => o.statusPesanan === "MENUNGGU_KONFIRMASI").length ?? 0

  // Hitung sisa stok menipis
  const lowStockCount =
    products?.filter((p) => p.isActive && p.stok < 5).length ?? 0

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header Selamat Datang */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 gap-1 text-xs">
              <ShieldCheckIcon className="size-3.5" />
              Sesi Administrator Aktif
            </Badge>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Pusat Pengelolaan Yura Sera
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Selamat datang di panel kendali toko buah. Pantau ringkasan omzet, inventaris, dan verifikasi pesanan masuk.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border bg-card px-4 py-2.5 shadow-xs text-xs text-muted-foreground">
          <ClockIcon className="size-4 text-emerald-600 shrink-0" />
          <span>{currentDate}</span>
        </div>
      </div>

      {/* Kartu Statistik Ringkasan Cepat */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Omzet Hari Ini */}
        <Card className="rounded-3xl border p-5 shadow-xs bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Omzet Hari Ini
            </span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <TrendingUpIcon className="size-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {salesReport ? formatRupiah(salesReport.omzetHariIni) : <Skeleton className="h-8 w-28" />}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Dari pesanan yang telah lunas
          </p>
        </Card>

        {/* Pesanan Perlu Konfirmasi */}
        <Card className={`rounded-3xl border p-5 shadow-xs ${
          pendingCount > 0
            ? "border-amber-500/50 bg-amber-50/50 dark:bg-amber-950/20"
            : ""
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">
              Pesanan Masuk
            </span>
            <div className={`flex size-8 items-center justify-center rounded-xl ${
              pendingCount > 0 ? "bg-amber-500 text-white animate-pulse" : "bg-muted text-muted-foreground"
            }`}>
              <AlertCircleIcon className="size-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {orders ? `${pendingCount} Menunggu` : <Skeleton className="h-8 w-24" />}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {pendingCount > 0 ? "Perlu konfirmasi admin via WhatsApp" : "Seluruh pesanan telah diproses"}
          </p>
        </Card>

        {/* Stok Menipis */}
        <Card className="rounded-3xl border p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Kondisi Inventaris
            </span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <BoxesIcon className="size-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {products ? (
              lowStockCount > 0 ? (
                <span className="text-amber-700 dark:text-amber-400 font-bold">
                  {lowStockCount} Menipis
                </span>
              ) : (
                "Stok Aman"
              )
            ) : (
              <Skeleton className="h-8 w-24" />
            )}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Total {products?.length ?? 0} jenis buah di katalog
          </p>
        </Card>
      </div>

      {/* Grid Modul Utama Admin */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ADMIN_MODULES.map((module) => {
          const Icon = module.icon
          return (
            <Card
              key={module.title}
              className="group relative flex flex-col justify-between rounded-3xl border bg-card p-6 shadow-xs transition-all hover:shadow-md hover:border-emerald-500/50"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 transition-transform group-hover:scale-105">
                    <Icon className="size-6" />
                  </div>
                  <Badge variant="outline" className="text-[11px] rounded-lg">
                    {module.badgeText}
                  </Badge>
                </div>

                <CardTitle className="text-base font-bold text-foreground">
                  {module.title}
                </CardTitle>
                <CardDescription className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {module.description}
                </CardDescription>
              </div>

              <div className="mt-6 pt-4 border-t">
                <Link href={module.href} className="block w-full">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between rounded-xl text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30"
                  >
                    <span>{module.actionLabel}</span>
                    <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Kartu Informasi & Panduan Operasional */}
      <Card className="rounded-3xl border bg-emerald-50/60 dark:bg-emerald-950/20 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-emerald-950 dark:text-emerald-100 flex items-center gap-2">
              <SparklesIcon className="size-4 text-emerald-600" />
              Alur Kerja Standar Toko
            </h2>
            <p className="text-xs text-emerald-900/80 dark:text-emerald-300/80 leading-relaxed max-w-2xl">
              Pesanan baru yang masuk melalui situs web berstatus Menunggu Konfirmasi. Segera hubungi pembeli via WhatsApp untuk memastikan ketersediaan buah dan tarif ongkos kirim ke alamat tujuan.
            </p>
          </div>
          <Link href="/admin/pesanan">
            <Button className="shrink-0 rounded-2xl bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 shadow-xs">
              Lihat Pesanan Perlu Konfirmasi
            </Button>
          </Link>
        </div>
      </Card>
    </main>
  )
}
