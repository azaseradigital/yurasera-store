"use client"

import Link from "next/link"
import Image from "next/image"
import {
  ShoppingBagIcon,
  Trash2Icon,
  PlusIcon,
  MinusIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  StoreIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "lucide-react"

import { useCart } from "@/lib/cart-context"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export default function KeranjangPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotal, totalItems } = useCart()

  const formattedSubtotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(subtotal)

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 lg:px-6">
      {/* Navigasi Kembali */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Kembali ke Katalog Buah</span>
        </Link>
        {items.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCart}
            className="text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2Icon className="mr-1.5 size-3.5" />
            Kosongkan Keranjang
          </Button>
        )}
      </div>

      {/* Judul Halaman */}
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          Keranjang Belanja
        </h1>
        <p className="text-sm text-muted-foreground">
          {items.length === 0
            ? "Belum ada produk buah di keranjang belanja Anda"
            : `Menampilkan ${totalItems} item buah segar siap dipesan`}
        </p>
      </div>

      {/* Konten Keranjang */}
      {items.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 px-4 text-center border-dashed">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground mb-4">
            <StoreIcon className="size-8" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">
            Keranjang Belanja Masih Kosong
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            Anda belum menambahkan buah segar ke keranjang. Jelajahi aneka buah lokal dan impor
            berkualitas pilihan dari toko {siteConfig.name}.
          </p>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default" }),
              "mt-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
            )}
          >
            <ShoppingBagIcon className="mr-2 size-4" />
            Mulai Belanja Buah
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Daftar Buah */}
          <div className="space-y-3 lg:col-span-8">
            {items.map((item) => {
              const itemTotal = new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              }).format(item.harga * item.kuantitas)

              const itemPrice = new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              }).format(item.harga)

              return (
                <Card key={item.productId} className="overflow-hidden shadow-xs">
                  <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4">
                    {/* Foto dan Info Produk */}
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <div className="relative size-18 shrink-0 overflow-hidden rounded-xl bg-muted border">
                        {item.fotoUrl ? (
                          <Image
                            src={item.fotoUrl}
                            alt={item.nama}
                            fill
                            sizes="72px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                            Foto
                          </div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold text-sm sm:text-base text-foreground line-clamp-1">
                          {item.nama}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {itemPrice} / {item.satuan}
                        </p>
                      </div>
                    </div>

                    {/* Kontrol Kuantitas dan Subtotal Item */}
                    <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6 pt-2 sm:pt-0 border-t sm:border-t-0">
                      {/* Kontrol Kuantitas */}
                      <div className="flex items-center gap-1.5 rounded-lg border bg-muted/30 p-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.productId, item.kuantitas - 1)}
                          className="size-7 rounded-md hover:bg-background"
                          aria-label={`Kurangi kuantitas ${item.nama}`}
                        >
                          <MinusIcon className="size-3.5" />
                        </Button>
                        <span className="min-w-8 text-center text-xs font-semibold">
                          {item.kuantitas}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.productId, item.kuantitas + 1)}
                          disabled={item.kuantitas >= item.stokMax}
                          className="size-7 rounded-md hover:bg-background disabled:opacity-40"
                          aria-label={`Tambah kuantitas ${item.nama}`}
                        >
                          <PlusIcon className="size-3.5" />
                        </Button>
                      </div>

                      {/* Subtotal Item */}
                      <div className="text-right min-w-24">
                        <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                          {itemTotal}
                        </span>
                      </div>

                      {/* Tombol Hapus */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.productId)}
                        className="size-8 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        aria-label={`Hapus ${item.nama} dari keranjang`}
                      >
                        <Trash2Icon className="size-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Kolom Kanan: Ringkasan Pesanan */}
          <div className="lg:col-span-4">
            <Card className="sticky top-20 shadow-xs">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">
                  Ringkasan Belanja
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-1">
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Total Varian Buah</span>
                    <span className="font-medium text-foreground">{items.length} varian</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Total Kuantitas</span>
                    <span className="font-medium text-foreground">{totalItems} item</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Estimasi Ongkos Kirim</span>
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">
                      Konfirmasi via WA
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Subtotal</span>
                  <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
                    {formattedSubtotal}
                  </span>
                </div>

                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  * Ongkos kirim dihitung berdasarkan jarak kurir dan dikonfirmasi langsung oleh admin
                  melalui WhatsApp setelah pemesanan.
                </p>

                <div className="pt-2">
                  <Link
                    href="/checkout"
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
                    )}
                  >
                    <span>Lanjut ke Pembayaran</span>
                    <ArrowRightIcon className="ml-2 size-4" />
                  </Link>
                </div>

                <div className="flex items-center gap-2 pt-2 text-[11px] text-muted-foreground">
                  <TruckIcon className="size-4 text-emerald-600 shrink-0" />
                  <span>Pengiriman cepat langsung dari toko lokal</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <ShieldCheckIcon className="size-4 text-emerald-600 shrink-0" />
                  <span>Jaminan kualitas buah segar dan garansi tukar</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
