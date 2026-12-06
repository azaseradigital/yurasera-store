"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useMutation } from "convex/react"
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  ShoppingBagIcon,
  MessageCircleIcon,
  TruckIcon,
  Building2Icon,
  CoinsIcon,
  StoreIcon,
  AlertCircleIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { getStoreWhatsappUrl } from "@/lib/site-config"

type PaymentMethod = "TRANSFER_MANUAL" | "COD"

interface CompletedOrderInfo {
  nomorPesanan: string
  namaPelanggan: string
  nomorWhatsapp: string
  totalPembayaran: number
  metodePembayaran: PaymentMethod
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const createOrder = useMutation(api.orders.public.mutations.createOrder)

  // Form State
  const [namaPelanggan, setNamaPelanggan] = useState("")
  const [nomorWhatsapp, setNomorWhatsapp] = useState("")
  const [alamatPengiriman, setAlamatPengiriman] = useState("")
  const [catatanPesanan, setCatatanPesanan] = useState("")
  const [metodePembayaran, setMetodePembayaran] = useState<PaymentMethod>("TRANSFER_MANUAL")

  // Validation & Submission State
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [completedOrder, setCompletedOrder] = useState<CompletedOrderInfo | null>(null)

  const formattedSubtotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(subtotal)

  // Validasi nomor WhatsApp format Indonesia
  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/[\s-]/g, "")
    // Terima format 08xxx atau 628xxx atau +628xxx (minimal 10 digit angka)
    return /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleaned)
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!namaPelanggan.trim()) {
      newErrors.namaPelanggan = "Nama lengkap penerima wajib diisi"
    }

    if (!nomorWhatsapp.trim()) {
      newErrors.nomorWhatsapp = "Nomor WhatsApp aktif wajib diisi"
    } else if (!validatePhone(nomorWhatsapp)) {
      newErrors.nomorWhatsapp = "Format nomor WhatsApp tidak valid (contoh: 081234567890)"
    }

    if (!alamatPengiriman.trim()) {
      newErrors.alamatPengiriman = "Alamat lengkap pengiriman wajib diisi"
    } else if (alamatPengiriman.trim().length < 10) {
      newErrors.alamatPengiriman = "Alamat terlalu singkat, mohon sertakan jalan, nomor, atau patokan rumah"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    if (items.length === 0) {
      setSubmitError("Keranjang belanja Anda kosong.")
      return
    }

    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const orderPayload = {
        namaPelanggan: namaPelanggan.trim(),
        nomorWhatsapp: nomorWhatsapp.trim(),
        alamatPengiriman: alamatPengiriman.trim(),
        catatanPesanan: catatanPesanan.trim() || undefined,
        metodePembayaran,
        items: items.map((i) => ({
          productId: i.productId as Id<"products">,
          kuantitas: i.kuantitas,
        })),
      }

      const result = await createOrder(orderPayload)

      // Simpan data order sukses untuk tampilan konfirmasi
      setCompletedOrder({
        nomorPesanan: result.nomorPesanan,
        namaPelanggan: namaPelanggan.trim(),
        nomorWhatsapp: nomorWhatsapp.trim(),
        totalPembayaran: subtotal,
        metodePembayaran,
      })

      // Kosongkan keranjang belanja setelah berhasil checkout
      clearCart()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan saat memproses pesanan."
      setSubmitError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Tampilan Sukses Checkout
  if (completedOrder) {
    const totalFormat = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(completedOrder.totalPembayaran)

    const rawWhatsappMessage =
      `Halo Admin Yura Sera, saya ingin konfirmasi pesanan:\n` +
      `Nomor Pesanan: ${completedOrder.nomorPesanan}\n` +
      `Nama: ${completedOrder.namaPelanggan}\n` +
      `Total Belanja: ${totalFormat} (belum termasuk ongkir)\n` +
      `Metode: ${completedOrder.metodePembayaran === "TRANSFER_MANUAL" ? "Transfer Bank Manual" : "COD (Bayar di Tempat)"}\n\n` +
      `Mohon info total ongkos kirim ke alamat saya. Terima kasih!`

    const whatsappUrl = getStoreWhatsappUrl(rawWhatsappMessage)

    return (
      <div className="min-h-screen bg-background py-10 px-4 sm:px-6">
        <main className="mx-auto max-w-xl">
          <Card className="rounded-3xl border border-emerald-600/30 bg-card p-6 sm:p-8 text-center shadow-md">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 mb-4">
              <CheckCircle2Icon className="size-10" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Pesanan Berhasil Dibuat!
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Terima kasih telah berbelanja di Toko Buah Yura Sera. Pesanan Anda telah tersimpan di sistem kami.
            </p>

            {/* Kotak Nomor Pesanan */}
            <div className="mt-6 rounded-2xl border bg-muted/40 p-4">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                Nomor Pesanan Resmi
              </span>
              <p className="mt-1 text-2xl font-black tracking-wide text-emerald-700 dark:text-emerald-400 font-mono">
                {completedOrder.nomorPesanan}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Gunakan nomor pesanan ini untuk melacak proses buah Anda.
              </p>
            </div>

            {/* Rincian Singkat */}
            <div className="mt-5 space-y-2 text-left text-xs sm:text-sm border-t pt-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nama Pemesan:</span>
                <span className="font-semibold text-foreground">{completedOrder.namaPelanggan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nomor WhatsApp:</span>
                <span className="font-semibold text-foreground">{completedOrder.nomorWhatsapp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Belanja Buah:</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">{totalFormat}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Metode Pembayaran:</span>
                <span className="font-semibold text-foreground">
                  {completedOrder.metodePembayaran === "TRANSFER_MANUAL"
                    ? "Transfer Bank Manual"
                    : "COD (Bayar di Tempat)"}
                </span>
              </div>
            </div>

            {/* Tombol Aksi WhatsApp */}
            <div className="mt-8 space-y-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
                <Button className="w-full h-12 gap-2 rounded-2xl bg-emerald-600 font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-98">
                  <MessageCircleIcon className="size-5" />
                  <span>Kirim Konfirmasi ke WhatsApp Toko</span>
                </Button>
              </a>

              <Link href={`/pesanan/${completedOrder.nomorPesanan}`} className="block w-full">
                <Button variant="outline" className="w-full h-11 rounded-2xl text-xs sm:text-sm">
                  Lihat Status Pelacakan Pesanan
                </Button>
              </Link>

              <Link href="/" className="block">
                <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">
                  Kembali ke Beranda Belanja
                </Button>
              </Link>
            </div>
          </Card>
        </main>
      </div>
    )
  }

  // Tampilan Jika Keranjang Kosong
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background py-16 px-4">
        <main className="mx-auto flex max-w-md flex-col items-center justify-center text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground mb-4">
            <StoreIcon className="size-7" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Keranjang Belanja Anda Kosong
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Anda belum menambahkan buah segar ke keranjang. Silakan pilih buah favorit Anda terlebih dahulu.
          </p>
          <Link href="/" className="mt-6">
            <Button className="gap-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
              <ArrowLeftIcon className="size-4" />
              <span>Mulai Belanja Buah Segar</span>
            </Button>
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-16">
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
        {/* Tombol Kembali */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 rounded-xl text-muted-foreground hover:text-foreground">
              <ArrowLeftIcon className="size-4" />
              <span>Kembali Belanja</span>
            </Button>
          </Link>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-2">
          Penyelesaian Pesanan Buah
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          Belanja langsung tanpa ribet membuat akun. Lengkapi kontak dan alamat tujuan pengiriman buah Anda.
        </p>

        {submitError && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            <AlertCircleIcon className="size-5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Formulir Data Pembeli (7 kolom) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Bagian Kontak Penerima */}
            <Card className="rounded-3xl p-5 sm:p-6 shadow-xs border bg-card">
              <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                  1
                </span>
                Data Penerima Buah
              </h2>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="nama" className="text-xs font-semibold">
                    Nama Lengkap Penerima <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nama"
                    type="text"
                    value={namaPelanggan}
                    onChange={(e) => setNamaPelanggan(e.target.value)}
                    placeholder="Contoh: Ibu Siti Rahmawati"
                    className="mt-1.5 h-11 rounded-xl"
                    aria-invalid={Boolean(errors.namaPelanggan)}
                    aria-describedby={errors.namaPelanggan ? "nama-error" : undefined}
                  />
                  {errors.namaPelanggan && (
                    <p id="nama-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.namaPelanggan}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="whatsapp" className="text-xs font-semibold">
                    Nomor WhatsApp Aktif <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    value={nomorWhatsapp}
                    onChange={(e) => setNomorWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="mt-1.5 h-11 rounded-xl"
                    aria-invalid={Boolean(errors.nomorWhatsapp)}
                    aria-describedby={errors.nomorWhatsapp ? "whatsapp-desc whatsapp-error" : "whatsapp-desc"}
                  />
                  <p id="whatsapp-desc" className="mt-1 text-[11px] text-muted-foreground">
                    Admin akan menghubungi nomor ini untuk konfirmasi ongkos kirim dan pengantaran.
                  </p>
                  {errors.nomorWhatsapp && (
                    <p id="whatsapp-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.nomorWhatsapp}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="alamat" className="text-xs font-semibold">
                    Alamat Lengkap Pengiriman <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="alamat"
                    rows={3}
                    value={alamatPengiriman}
                    onChange={(e) => setAlamatPengiriman(e.target.value)}
                    placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, patokan lokasi..."
                    className="mt-1.5 rounded-xl resize-none"
                    aria-invalid={Boolean(errors.alamatPengiriman)}
                    aria-describedby={errors.alamatPengiriman ? "alamat-error" : undefined}
                  />
                  {errors.alamatPengiriman && (
                    <p id="alamat-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.alamatPengiriman}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="catatan" className="text-xs font-semibold">
                    Catatan Khusus untuk Toko (Opsional)
                  </Label>
                  <Input
                    id="catatan"
                    type="text"
                    value={catatanPesanan}
                    onChange={(e) => setCatatanPesanan(e.target.value)}
                    placeholder="Contoh: Tolong pilihkan mangga yang matang pohon"
                    className="mt-1.5 h-11 rounded-xl"
                  />
                </div>
              </div>
            </Card>

            {/* Bagian Pilihan Metode Pembayaran */}
            <Card className="rounded-3xl p-5 sm:p-6 shadow-xs border bg-card">
              <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                  2
                </span>
                Metode Pembayaran
              </h2>

              <div role="radiogroup" aria-label="Pilihan Metode Pembayaran" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Opsi Transfer Manual */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={metodePembayaran === "TRANSFER_MANUAL"}
                  onClick={() => setMetodePembayaran("TRANSFER_MANUAL")}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    metodePembayaran === "TRANSFER_MANUAL"
                      ? "border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs"
                      : "border-border hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2Icon className={`size-5 ${metodePembayaran === "TRANSFER_MANUAL" ? "text-emerald-600" : "text-muted-foreground"}`} />
                    <span className="text-sm font-bold text-foreground">Transfer Bank Manual</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Transfer ke rekening BCA/Mandiri/BRI toko, kirim bukti bayar via WhatsApp.
                  </p>
                </button>

                {/* Opsi COD */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={metodePembayaran === "COD"}
                  onClick={() => setMetodePembayaran("COD")}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    metodePembayaran === "COD"
                      ? "border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs"
                      : "border-border hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CoinsIcon className={`size-5 ${metodePembayaran === "COD" ? "text-emerald-600" : "text-muted-foreground"}`} />
                    <span className="text-sm font-bold text-foreground">Bayar di Tempat (COD)</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Bayar tunai kepada kurir saat buah segar tiba di alamat tujuan Anda.
                  </p>
                </button>
              </div>

              {metodePembayaran === "TRANSFER_MANUAL" && (
                <div className="mt-4 rounded-2xl bg-muted/40 p-3.5 text-xs text-foreground/90 space-y-1">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-400">Rekening Resmi Toko Yura Sera:</p>
                  <p>• Bank BCA: <span className="font-mono font-bold">123-456-7890</span> (a.n. Yura Sera Toko Buah)</p>
                  <p>• Bank Mandiri: <span className="font-mono font-bold">987-654-3210</span> (a.n. Yura Sera Toko Buah)</p>
                </div>
              )}
            </Card>
          </div>

          {/* Kolom Ringkasan Belanja (5 kolom) */}
          <div className="lg:col-span-5">
            <Card className="rounded-3xl p-5 sm:p-6 shadow-xs border bg-card sticky top-20">
              <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                <ShoppingBagIcon className="size-5 text-emerald-600" />
                Ringkasan Belanja ({items.length} Buah)
              </h2>

              <div className="max-h-60 overflow-y-auto space-y-3 pr-1 scrollbar-none divide-y">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3 pt-3 first:pt-0">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-muted">
                      {item.fotoUrl ? (
                        <Image src={item.fotoUrl} alt={item.nama} fill sizes="48px" className="object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[9px] text-muted-foreground">Foto</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="line-clamp-1 text-xs font-semibold text-foreground">{item.nama}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {item.kuantitas} {item.satuan} × {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(item.harga)}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(item.harga * item.kuantitas)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Rincian Kalkulasi Harga */}
              <div className="mt-5 space-y-2 border-t pt-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal Belanja:</span>
                  <span className="font-semibold text-foreground">{formattedSubtotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Ongkos Kirim:</span>
                  <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                    Dikonfirmasi via WhatsApp
                  </span>
                </div>
                <div className="flex justify-between border-t pt-2 text-sm">
                  <span className="font-bold text-foreground">Total Estimasi:</span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400 text-base">
                    {formattedSubtotal}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-[11px] text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
                <TruckIcon className="size-4 shrink-0" />
                <span>Pengiriman lokal hari yang sama untuk menjaga kesegaran buah.</span>
              </div>

              {/* Tombol Buat Pesanan */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full h-12 rounded-2xl bg-emerald-600 text-sm font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-98 disabled:opacity-50"
              >
                {isSubmitting ? "Memproses Pesanan..." : "Konfirmasi & Buat Pesanan"}
              </Button>
            </Card>
          </div>
        </form>
      </main>
    </div>
  )
}
