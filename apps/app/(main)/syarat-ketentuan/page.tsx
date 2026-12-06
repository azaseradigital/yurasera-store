import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  CreditCardIcon,
  FileTextIcon,
  PhoneIcon,
  RotateCcwIcon,
  TruckIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteConfig, getStoreWhatsappUrl } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Syarat & Ketentuan Layanan | Yura Sera",
  description:
    "Syarat dan ketentuan pemesanan buah segar, garansi mutu, dan kebijakan pengiriman resmi Toko Buah Yura Sera.",
}

export default function SyaratKetentuanPage() {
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
              <FileTextIcon className="size-8" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                Syarat & Ketentuan Layanan
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Terakhir diperbarui: 26 Oktober 2026 • Toko Buah Resmi {siteConfig.name}
              </p>
            </div>
          </div>
        </div>

        {/* 1. Ketentuan Umum Pemesanan */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400 flex items-center gap-2">
              <BadgeCheckIcon className="size-5" />
              <span>1. Ketentuan Umum & Pemesanan</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Selamat datang di <strong>{siteConfig.name}</strong>. Dengan melakukan pemesanan buah segar melalui katalog situs web kami, Anda dianggap telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Pemesanan dapat dilakukan setiap hari secara online 24 jam.</li>
              <li>Waktu konfirmasi dan pemrosesan pesanan berlangsung pada jam operasional toko: {siteConfig.contact.hours}.</li>
              <li>Pelanggan wajib mengisi nomor WhatsApp aktif dan alamat pengiriman dengan lengkap guna memudahkan proses pengantaran kurir.</li>
            </ul>
          </CardContent>
        </Card>

        {/* 2. Standar Mutu & Bobot Buah */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400">
              2. Ketersediaan Produk & Standar Mutu Buah
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Produk yang kami sediakan adalah komoditas buah segar alami yang kualitasnya diseleksi dengan teliti sebelum pengemasan:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Karena sifat alami hasil panen, ukuran, bentuk, dan warna buah dapat memiliki sedikit variasi alami dari foto katalog.</li>
              <li>Untuk produk bersatuan kilogram (kg), penimbangan dilakukan secara jujur dan seksama menggunakan timbangan digital terkalibrasi.</li>
              <li>Jika stok buah tertentu habis atau kualitas panen pada hari pemesanan dinilai kurang memenuhi standar kesegaran prima kami, tim admin akan mengonfirmasi kepada Anda untuk penawaran penggantian atau pembatalan pesanan.</li>
            </ul>
          </CardContent>
        </Card>

        {/* 3. Pembayaran & Ongkos Kirim */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400 flex items-center gap-2">
              <CreditCardIcon className="size-5" />
              <span>3. Metode Pembayaran & Ongkos Kirim</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>Kami menyediakan dua metode pembayaran resmi demi kenyamanan Anda:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Transfer Bank Manual:</strong> Pelanggan mengirimkan pembayaran ke rekening resmi toko setelah rincian total dan ongkos kirim disepakati via WhatsApp. Bukti transfer cukup dikirimkan melalui chat WhatsApp toko.
              </li>
              <li>
                <strong>Bayar di Tempat (COD):</strong> Pelanggan membayar secara tunai langsung kepada kurir saat buah tiba di alamat pengantaran.
              </li>
              <li>
                <strong>Ongkos Kirim:</strong> Nominal ongkos kirim dihitung berdasarkan jarak tempuh dari gerai toko ke alamat Anda, dan akan diinformasikan oleh admin via WhatsApp sebelum pesanan diberangkatkan.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 4. Pengiriman & Jadwal Kurir */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400 flex items-center gap-2">
              <TruckIcon className="size-5" />
              <span>4. Pengiriman & Pengemasan</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Setiap pesanan buah dikemas menggunakan kemasan bersih, higienis, dan aman untuk menjaga buah tidak tertindih atau mengalami benturan selama perjalanan kurir.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Pengiriman dilakukan pada hari yang sama (*same-day*) untuk pesanan yang terkonfirmasi dalam jam layanan harian toko.</li>
              <li>Pesanan yang masuk di luar jam layanan akan diproses pada pagi hari berikutnya demi menjaga kesegaran buah saat diterima.</li>
            </ul>
          </CardContent>
        </Card>

        {/* 5. Garansi Kesegaran & Prosedur Komplain */}
        <Card className="rounded-2xl border border-border/80 shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400 flex items-center gap-2">
              <RotateCcwIcon className="size-5" />
              <span>5. Garansi Kesegaran & Prosedur Komplain</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Kepuasan pelanggan adalah prioritas utama kami. Kami menyediakan <strong>Garansi Penggantian Buah Segar</strong> dengan ketentuan sebagai berikut:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Komplain buah rusak, busuk dari dalam, atau tidak sesuai pesanan dapat diajukan maksimal <strong>1 x 24 jam</strong> sejak paket diterima.</li>
              <li>Pelanggan cukup mengirimkan foto atau video bukti kondisi buah serta menyebutkan nomor pesanan (contoh: <code>YS-20261024-XXXX</code>) ke nomor WhatsApp resmi kami.</li>
              <li>Tim admin akan segera memberikan solusi terbaik berupa penggantian buah pada pengiriman berikutnya atau pengembalian dana (*refund*) sesuai kesepakatan.</li>
            </ul>
          </CardContent>
        </Card>

        {/* 6. Kontak Bantuan */}
        <Card className="rounded-2xl border border-border/80 shadow-xs bg-[#f4f8f0] dark:bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#075b38] dark:text-emerald-400">
              Pertanyaan & Bantuan Layanan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              Jika Anda memiliki pertanyaan lebih lanjut mengenai syarat dan ketentuan ini atau membutuhkan asistensi belanja buah, silakan menghubungi tim layanan pelanggan kami:
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
              <a
                href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin bertanya tentang syarat dan ketentuan layanan")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="rounded-xl bg-[#075b38] hover:bg-[#0b7446] text-white">
                  <PhoneIcon className="mr-2 size-4" />
                  Hubungi Layanan Pelanggan
                </Button>
              </a>
              <span className="text-xs text-muted-foreground">
                Email: {siteConfig.contact.email} • Jam Kerja: {siteConfig.contact.hours}
              </span>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
