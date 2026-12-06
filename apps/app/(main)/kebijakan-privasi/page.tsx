import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  LockIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserCheckIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteConfig, getStoreWhatsappUrl } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Kebijakan Privasi | Yura Sera",
  description:
    "Kebijakan privasi dan standar perlindungan data pelanggan resmi Toko Buah Yura Sera.",
}

export default function KebijakanPrivasiPage() {
  return (
    <div className="min-h-screen bg-background py-10 sm:py-14 px-4 sm:px-6">
      <main className="mx-auto max-w-4xl space-y-8">
        {/* Tombol Kembali & Header Halaman */}
        <div>
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="mb-4 -ml-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeftIcon className="mr-2 size-4" />
              Kembali ke Beranda
            </Button>
          </Link>

          <div className="flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#e3efd7] text-[#075b38] dark:bg-emerald-950/60 dark:text-emerald-400">
              <ShieldCheckIcon className="size-8" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                Kebijakan Privasi
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Terakhir diperbarui: 26 Oktober 2026 • Toko Buah Resmi {siteConfig.name}
              </p>
            </div>
          </div>
        </div>

        {/* 1. Pengantar */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400 flex items-center gap-2">
              <UserCheckIcon className="size-5" />
              <span>Komitmen Perlindungan Privasi Anda</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Di <strong>{siteConfig.name}</strong>, kami sangat menghargai privasi dan kepercayaan seluruh pelanggan. Dokumen Kebijakan Privasi ini menerangkan bagaimana informasi pribadi Anda dikumpulkan, digunakan, disimpan, dan dilindungi saat berbelanja buah segar melalui situs web resmi kami.
            </p>
            <p>
              Dengan menggunakan layanan pemesanan kami, Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan ketentuan yang diuraikan dalam kebijakan ini.
            </p>
          </CardContent>
        </Card>

        {/* 2. Informasi yang Kami Kumpulkan */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400">
              Data Pribadi yang Kami Kumpulkan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              Kami hanya mengumpulkan data yang benar-benar dibutuhkan untuk memproses dan mengantarkan pesanan buah segar ke alamat Anda:
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Identitas Pembeli:</strong> Nama lengkap pelanggan untuk keperluan identifikasi penerima paket buah.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Nomor Kontak WhatsApp:</strong> Nomor telepon aktif untuk verifikasi pesanan, koordinasi ongkos kirim, dan konfirmasi pengiriman oleh kurir.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Alamat Pengiriman Lengkap:</strong> Titik pengantaran, kelurahan/kecamatan, dan petunjuk jalan untuk kelancaran kurir.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Catatan Pesanan Khusus:</strong> Preferensi kematangan buah atau permintaan pengemasan khusus yang Anda cantumkan di halaman checkout.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 3. Tujuan Penggunaan Data */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400">
              Tujuan Penggunaan Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>Informasi yang Anda berikan dimanfaatkan semata-mata untuk:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Memverifikasi ketersediaan stok buah pilihan Anda.</li>
              <li>Menghubungi Anda via WhatsApp resmi toko mengenai kepastian estimasi ongkos kirim dan jadwal pengantaran.</li>
              <li>Menyiapkan tanda terima pembayaran (*invoice*) dan memperbarui status pelacakan pesanan.</li>
              <li>Memberikan layanan purna jual seperti respons cepat terhadap keluhan atau garansi penggantian buah.</li>
            </ul>
          </CardContent>
        </Card>

        {/* 4. Keamanan & Jaminan Kerahasiaan */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400 flex items-center gap-2">
              <LockIcon className="size-5" />
              <span>Keamanan & Jaminan Kerahasiaan Data</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Kami menerapkan langkah-langkah keamanan teknis dan operasional untuk melindungi data pribadi Anda dari akses yang tidak sah:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Tidak Ada Penjualan Data:</strong> Kami tidak pernah menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga pengiklan mana pun.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Akses Terbatas:</strong> Hanya staf berwenang yang memiliki izin akses ke sistem manajemen pesanan untuk pemenuhan kurir.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="size-4 shrink-0 mt-0.5 text-[#075b38] dark:text-emerald-400" />
                <span>
                  <strong>Enkripsi Jaringan:</strong> Seluruh komunikasi antara browser Anda dan server kami dienkripsi menggunakan protokol HTTPS standar industri.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 5. Hak Pelanggan & Kontak */}
        <Card className="rounded-2xl border border-border/80 shadow-xs bg-[#f4f8f0] dark:bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400">
              Pertanyaan & Hak Pelanggan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              Anda berhak setiap saat untuk menanyakan data pesanan yang tersimpan, meminta pembaruan nomor kontak, atau meminta penghapusan riwayat data kontak Anda dari catatan layanan kami.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
              <a
                href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin menanyakan tentang kebijakan privasi data")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="rounded-xl bg-[#075b38] hover:bg-[#0b7446] text-white">
                  <PhoneIcon className="mr-2 size-4" />
                  Hubungi WhatsApp Admin
                </Button>
              </a>
              <span className="text-xs text-muted-foreground">
                Email dukungan: {siteConfig.contact.email}
              </span>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
