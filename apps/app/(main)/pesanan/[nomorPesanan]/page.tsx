"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import { useQuery } from "convex/react"
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  ClockIcon,
  PackageIcon,
  TruckIcon,
  BadgeCheckIcon,
  XCircleIcon,
  MessageCircleIcon,
  SearchIcon,
  PackageSearchIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { getStoreWhatsappUrl } from "@/lib/site-config"

// ─── Status helpers ────────────────────────────────────────────────────────────

type StatusPesanan =
  | "MENUNGGU_KONFIRMASI"
  | "DIPROSES"
  | "DIKIRIM"
  | "SELESAI"
  | "DIBATALKAN"

type StatusPembayaran = "BELUM_DIKONFIRMASI" | "LUNAS" | "DIBATALKAN"

const TAHAPAN: Array<{
  key: StatusPesanan
  label: string
  Icon: React.ElementType
  description: string
}> = [
  {
    key: "MENUNGGU_KONFIRMASI",
    label: "Menunggu Konfirmasi",
    Icon: ClockIcon,
    description: "Pesanan masuk, menunggu konfirmasi dari admin toko.",
  },
  {
    key: "DIPROSES",
    label: "Sedang Diproses",
    Icon: PackageIcon,
    description: "Admin sedang menyiapkan dan mengemas buah pilihan Anda.",
  },
  {
    key: "DIKIRIM",
    label: "Sedang Dikirim",
    Icon: TruckIcon,
    description: "Buah segar Anda sedang dalam perjalanan menuju alamat tujuan.",
  },
  {
    key: "SELESAI",
    label: "Selesai Diterima",
    Icon: BadgeCheckIcon,
    description: "Pesanan telah diterima. Selamat menikmati buah segar Yura Sera!",
  },
]

const STATUS_PESANAN_INDEX: Record<StatusPesanan, number> = {
  MENUNGGU_KONFIRMASI: 0,
  DIPROSES: 1,
  DIKIRIM: 2,
  SELESAI: 3,
  DIBATALKAN: -1,
}

function badgePembayaran(status: StatusPembayaran) {
  if (status === "LUNAS")
    return (
      <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border-emerald-200">
        Lunas
      </Badge>
    )
  if (status === "DIBATALKAN")
    return (
      <Badge variant="destructive">Dibatalkan</Badge>
    )
  return (
    <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border-amber-200">
      Belum Dikonfirmasi
    </Badge>
  )
}

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatDateTime(timestamp: number) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(timestamp))
}

// ─── Komponen Progress Stepper ─────────────────────────────────────────────────

function ProgressStepper({ statusPesanan }: { statusPesanan: StatusPesanan }) {
  const isCancelled = statusPesanan === "DIBATALKAN"
  const currentIdx = STATUS_PESANAN_INDEX[statusPesanan]

  if (isCancelled) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
        <XCircleIcon className="size-5 shrink-0" />
        <span className="font-semibold">Pesanan ini telah dibatalkan.</span>
      </div>
    )
  }

  return (
    <ol className="relative space-y-0">
      {TAHAPAN.map((tahap, idx) => {
        const isDone = idx < currentIdx
        const isCurrent = idx === currentIdx
        const isPending = idx > currentIdx

        return (
          <li key={tahap.key} className="flex gap-4 pb-6 last:pb-0">
            {/* Garis vertikal kiri */}
            <div className="flex flex-col items-center">
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  isDone
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : isCurrent
                    ? "border-emerald-600 bg-white text-emerald-600 dark:bg-background"
                    : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {isDone ? (
                  <CheckCircle2Icon className="size-4" />
                ) : (
                  <tahap.Icon className="size-4" />
                )}
              </div>
              {idx < TAHAPAN.length - 1 && (
                <div
                  className={`w-0.5 flex-1 mt-1 ${
                    isDone ? "bg-emerald-500" : "bg-border"
                  }`}
                />
              )}
            </div>

            {/* Label dan deskripsi */}
            <div className="pt-0.5 pb-2">
              <p
                className={`text-sm font-semibold ${
                  isCurrent
                    ? "text-emerald-700 dark:text-emerald-400"
                    : isPending
                    ? "text-muted-foreground"
                    : "text-foreground"
                }`}
              >
                {tahap.label}
                {isCurrent && (
                  <span className="ml-2 inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    Saat Ini
                  </span>
                )}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{tahap.description}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

// ─── Halaman Utama ─────────────────────────────────────────────────────────────

export default function DetailPesananPage() {
  const params = useParams()
  const router = useRouter()
  const nomorPesanan = (params.nomorPesanan as string).toUpperCase()

  // State untuk pencarian nomor pesanan lain dari halaman ini
  const [searchInput, setSearchInput] = useState(nomorPesanan)

  const order = useQuery(api.orders.public.queries.getOrderByNomor, { nomorPesanan })

  const handleSearchOther = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = searchInput.trim().toUpperCase()
    if (trimmed && trimmed !== nomorPesanan) {
      router.push(`/pesanan/${trimmed}`)
    }
  }

  // ── Loading state ──
  if (order === undefined) {
    return (
      <div className="min-h-screen bg-background py-10 px-4 sm:px-6">
        <main className="mx-auto max-w-2xl space-y-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-40 w-full rounded-3xl" />
          <Skeleton className="h-60 w-full rounded-3xl" />
        </main>
      </div>
    )
  }

  // ── Not found state ──
  if (order === null) {
    return (
      <div className="min-h-screen bg-background py-16 px-4">
        <main className="mx-auto max-w-md flex flex-col items-center text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground mb-4">
            <PackageSearchIcon className="size-8" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Pesanan Tidak Ditemukan</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Nomor pesanan <span className="font-mono font-semibold text-foreground">{nomorPesanan}</span> tidak ditemukan dalam sistem kami.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Pastikan nomor pesanan sudah benar atau hubungi admin toko via WhatsApp.
          </p>

          {/* Cari nomor pesanan lain */}
          <form onSubmit={handleSearchOther} className="mt-6 flex w-full gap-2">
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="YS-YYYYMMDD-XXXX"
              aria-label="Nomor pesanan"
              className="h-10 rounded-xl font-mono text-sm"
            />
            <Button
              type="submit"
              size="sm"
              aria-label="Cari nomor pesanan"
              className="h-10 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <SearchIcon className="size-4" />
            </Button>
          </form>

          <Link href="/" className="mt-4">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
              <ArrowLeftIcon className="size-3.5 mr-1" />
              Kembali Belanja
            </Button>
          </Link>
        </main>
      </div>
    )
  }

  // ── Buat link WhatsApp konfirmasi ──
  const totalFormat = formatRupiah(order.totalPembayaran)
  const metodeLabel =
    order.metodePembayaran === "TRANSFER_MANUAL" ? "Transfer Bank Manual" : "COD (Bayar di Tempat)"
  const rawWhatsappMessage =
    `Halo Admin Yura Sera, saya ingin konfirmasi pesanan:\n` +
    `Nomor Pesanan: ${order.nomorPesanan}\n` +
    `Nama: ${order.namaPelanggan}\n` +
    `Total Belanja: ${totalFormat} (belum termasuk ongkir)\n` +
    `Metode: ${metodeLabel}\n\n` +
    `Mohon info total ongkos kirim ke alamat saya. Terima kasih!`

  const whatsappUrl = getStoreWhatsappUrl(rawWhatsappMessage)

  return (
    <div className="min-h-screen bg-background pb-16">
      <main className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6">
        {/* Tombol kembali */}
        <div className="mb-6 flex items-center gap-2">
          <Link href="/pesanan">
            <Button variant="ghost" size="sm" className="gap-2 rounded-xl text-muted-foreground hover:text-foreground">
              <ArrowLeftIcon className="size-4" />
              Cari Pesanan Lain
            </Button>
          </Link>
        </div>

        {/* Header nomor pesanan */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
            Detail Pesanan
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-black tracking-wide text-emerald-700 dark:text-emerald-400 font-mono">
            {order.nomorPesanan}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Dipesan pada: {formatDateTime(order.waktuPesanan)}
          </p>
        </div>

        <div className="space-y-5">
          {/* Status pembayaran */}
          <Card className="rounded-3xl border bg-card p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Status Pembayaran
                </p>
                <div className="mt-1.5">{badgePembayaran(order.statusPembayaran)}</div>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Metode
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">{metodeLabel}</p>
              </div>
            </div>
          </Card>

          {/* Progress Stepper */}
          <Card className="rounded-3xl border bg-card p-5 sm:p-6 shadow-xs">
            <h2 className="text-sm font-bold text-foreground mb-5">Status Pengiriman Buah</h2>
            <ProgressStepper statusPesanan={order.statusPesanan} />
          </Card>

          {/* Daftar item buah */}
          <Card className="rounded-3xl border bg-card p-5 sm:p-6 shadow-xs">
            <h2 className="text-sm font-bold text-foreground mb-4">Daftar Buah yang Dipesan</h2>
            <div className="divide-y space-y-0">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{item.nama}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.kuantitas} {item.satuan} × {formatRupiah(item.harga)}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    {formatRupiah(item.subtotal)}
                  </span>
                </div>
              ))}
            </div>

            {/* Rincian harga */}
            <div className="mt-4 space-y-1.5 border-t pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal Buah:</span>
                <span className="font-semibold text-foreground">{formatRupiah(order.subtotal)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Ongkos Kirim:</span>
                {order.ongkosKirim != null ? (
                  <span className="font-semibold text-foreground">{formatRupiah(order.ongkosKirim)}</span>
                ) : (
                  <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">Dikonfirmasi via WhatsApp</span>
                )}
              </div>
              <div className="flex justify-between border-t pt-2 text-sm">
                <span className="font-bold text-foreground">Total Pembayaran:</span>
                <span className="font-extrabold text-emerald-700 dark:text-emerald-400 text-base">
                  {formatRupiah(order.totalPembayaran)}
                </span>
              </div>
            </div>
          </Card>

          {/* Info penerima */}
          <Card className="rounded-3xl border bg-card p-5 sm:p-6 shadow-xs">
            <h2 className="text-sm font-bold text-foreground mb-4">Informasi Penerima</h2>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="w-36 shrink-0 text-muted-foreground text-xs">Nama Penerima</span>
                <span className="font-semibold text-foreground">{order.namaPelanggan}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-36 shrink-0 text-muted-foreground text-xs">Nomor WhatsApp</span>
                <span className="font-semibold text-foreground">{order.nomorWhatsapp}</span>
              </div>
              <div className="flex gap-2">
                <span className="w-36 shrink-0 text-muted-foreground text-xs">Alamat Pengiriman</span>
                <span className="font-semibold text-foreground leading-relaxed">{order.alamatPengiriman}</span>
              </div>
              {order.catatanPesanan && (
                <div className="flex gap-2">
                  <span className="w-36 shrink-0 text-muted-foreground text-xs">Catatan Toko</span>
                  <span className="text-foreground italic">{order.catatanPesanan}</span>
                </div>
              )}
            </div>
          </Card>

          {/* Tombol WhatsApp konfirmasi */}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
            <Button className="w-full h-12 gap-2 rounded-2xl bg-emerald-600 font-bold text-white shadow-sm hover:bg-emerald-700">
              <MessageCircleIcon className="size-5" />
              Hubungi Admin via WhatsApp untuk Konfirmasi Pesanan
            </Button>
          </a>

          <p className="text-center text-xs text-muted-foreground">
            Status pesanan diperbarui secara otomatis. Refresh halaman untuk melihat pembaruan terbaru.
          </p>
        </div>
      </main>
    </div>
  )
}
