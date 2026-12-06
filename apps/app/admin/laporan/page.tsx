"use client"

import { useState } from "react"
import Link from "next/link"
import { useQuery } from "convex/react"
import {
  TrendingUpIcon,
  CalendarIcon,
  DollarSignIcon,
  ShoppingBagIcon,
  ArrowLeftIcon,
  RotateCwIcon,
  SparklesIcon,
  CheckCircle2Icon,
  AwardIcon,
  ClockIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

export default function AdminLaporanPage() {
  const [clientNow, setClientNow] = useState<number>(() => Date.now())

  // Refresh data timestamp
  const handleRefresh = () => {
    setClientNow(Date.now())
  }

  const report = useQuery(api.orders.public.queries.getSalesReport, {
    now: clientNow,
  })

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val)

  const formatDateTime = (timestamp: number) =>
    new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(timestamp))

  // Rata-rata transaksi lunas (AOV)
  const averageOrderValue =
    report && report.totalTransaksiLunas > 0
      ? Math.round(report.totalOmzet / report.totalTransaksiLunas)
      : 0

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header Halaman */}
      <div>
        <Link href="/admin">
          <Button
            variant="ghost"
            size="sm"
            className="mb-3 gap-1.5 rounded-xl text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeftIcon className="size-3.5" />
            <span>Kembali ke Beranda Admin</span>
          </Button>
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Laporan Omzet & Penjualan
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Ringkasan pendapatan toko terverifikasi lunas, tren volume transaksi, dan buah terlaris.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="gap-2 rounded-xl text-xs"
          >
            <RotateCwIcon className="size-3.5" />
            <span>Segarkan Data</span>
          </Button>
        </div>
      </div>

      {/* Grid 4 Kartu Omzet Terverifikasi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            {report ? formatRupiah(report.omzetHariIni) : <Skeleton className="h-8 w-28" />}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">24 jam terakhir (pesanan lunas)</p>
        </Card>

        {/* Omzet Mingguan */}
        <Card className="rounded-3xl border p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Omzet 7 Hari Terakhir
            </span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <CalendarIcon className="size-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {report ? formatRupiah(report.omzetMingguIni) : <Skeleton className="h-8 w-28" />}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">7 hari periode berjalan</p>
        </Card>

        {/* Omzet Bulanan */}
        <Card className="rounded-3xl border p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Omzet 30 Hari Terakhir
            </span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
              <DollarSignIcon className="size-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {report ? formatRupiah(report.omzetBulanIni) : <Skeleton className="h-8 w-28" />}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">30 hari periode berjalan</p>
        </Card>

        {/* Total Akumulasi Omzet */}
        <Card className="rounded-3xl border p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Total Seluruh Omzet
            </span>
            <div className="flex size-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <CheckCircle2Icon className="size-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {report ? formatRupiah(report.totalOmzet) : <Skeleton className="h-8 w-28" />}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Dari {report?.totalTransaksiLunas ?? 0} transaksi lunas
          </p>
        </Card>
      </div>

      {/* Ringkasan Metrik Performa */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="rounded-3xl border p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <ShoppingBagIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Transaksi Lunas Terverifikasi</p>
              <div className="text-xl font-bold text-foreground">
                {report ? `${report.totalTransaksiLunas} Pesanan` : <Skeleton className="h-6 w-20" />}
              </div>
            </div>
          </div>
        </Card>

        <Card className="rounded-3xl border p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <SparklesIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Rata-rata Nilai Belanja (AOV)</p>
              <div className="text-xl font-bold text-foreground">
                {report ? formatRupiah(averageOrderValue) : <Skeleton className="h-6 w-24" />}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Grid Dua Kolom: Buah Terlaris & Transaksi Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Tabel Buah Terlaris (7 Kolom) */}
        <div className="lg:col-span-7">
          <Card className="rounded-3xl border shadow-xs overflow-hidden">
            <CardHeader className="p-5 border-b bg-muted/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <AwardIcon className="size-4 text-amber-500" />
                    Peringkat Buah Terlaris
                  </CardTitle>
                  <CardDescription className="text-xs mt-1">
                    Berdasarkan kuantitas buah yang terjual dari pesanan lunas.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b text-muted-foreground uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-2.5 px-4 w-12 text-center">No</th>
                    <th className="py-2.5 px-4">Nama Buah</th>
                    <th className="py-2.5 px-4 text-center">Volume Terjual</th>
                    <th className="py-2.5 px-4 text-right">Nilai Penjualan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {report === undefined ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-muted-foreground">
                        <Skeleton className="h-8 w-full" />
                      </td>
                    </tr>
                  ) : report.buahTerlaris.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-muted-foreground">
                        Belum ada data buah terjual dari pesanan lunas.
                      </td>
                    </tr>
                  ) : (
                    report.buahTerlaris.map((buah, idx) => (
                      <tr key={buah.nama} className="hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-4 text-center font-bold text-muted-foreground">
                          {idx === 0 ? (
                            <span className="flex size-6 mx-auto items-center justify-center rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                              1
                            </span>
                          ) : (
                            idx + 1
                          )}
                        </td>
                        <td className="py-3 px-4 font-semibold text-foreground text-sm">
                          {buah.nama}
                        </td>
                        <td className="py-3 px-4 text-center font-bold font-mono text-emerald-700 dark:text-emerald-400">
                          {buah.totalKuantitas} {buah.satuan}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-foreground">
                          {formatRupiah(buah.totalPenjualan)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Riwayat Transaksi Lunas Terbaru (5 Kolom) */}
        <div className="lg:col-span-5">
          <Card className="rounded-3xl border shadow-xs overflow-hidden">
            <CardHeader className="p-5 border-b bg-muted/20">
              <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <ClockIcon className="size-4 text-emerald-600" />
                Transaksi Lunas Terbaru
              </CardTitle>
              <CardDescription className="text-xs mt-1">
                Daftar pembayaran yang telah terverifikasi masuk ke rekening toko.
              </CardDescription>
            </CardHeader>
            <div className="p-4 space-y-3">
              {report === undefined ? (
                <Skeleton className="h-32 w-full rounded-2xl" />
              ) : report.transaksiTerbaru.length === 0 ? (
                <p className="py-8 text-center text-xs text-muted-foreground">
                  Belum ada transaksi berstatus lunas.
                </p>
              ) : (
                report.transaksiTerbaru.map((trx) => (
                  <div
                    key={trx._id}
                    className="flex items-center justify-between rounded-2xl border p-3 hover:bg-muted/30 transition-colors text-xs"
                  >
                    <div>
                      <p className="font-mono font-bold text-foreground text-xs">
                        {trx.nomorPesanan}
                      </p>
                      <p className="text-muted-foreground text-[11px]">
                        {trx.namaPelanggan} • {formatDateTime(trx.waktuPesanan)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-700 dark:text-emerald-400">
                        {formatRupiah(trx.totalPembayaran)}
                      </p>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 mt-0.5">
                        {trx.metodePembayaran === "TRANSFER_MANUAL" ? "Transfer" : "COD"}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
