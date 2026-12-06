"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useQuery } from "convex/react"
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  AlertCircleIcon,
  XCircleIcon,
  ShoppingBagIcon,
  MinusIcon,
  PlusIcon,
  SparklesIcon,
  ShieldCheckIcon,
  TruckIcon,
  MessageCircleIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useCart } from "@/lib/cart-context"

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = use(params)
  const productId = resolvedParams.id as Id<"products">

  const product = useQuery(api.products.public.queries.getProduct, {
    productId,
  })

  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  if (product === undefined) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center gap-2">
          <Skeleton className="h-9 w-32 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-3xl" />
          <div className="flex flex-col space-y-4">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-8 w-3/4 rounded-xl" />
            <Skeleton className="h-6 w-1/3 rounded-xl" />
            <Skeleton className="h-24 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  if (product === null) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950/40">
          <AlertCircleIcon className="size-7" />
        </div>
        <h2 className="mt-4 text-xl font-bold tracking-tight text-foreground">
          Produk Tidak Ditemukan
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Buah yang Anda cari mungkin sudah tidak tersedia atau tautan tidak valid.
        </p>
        <Link href="/" className="mt-6">
          <Button className="gap-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
            <ArrowLeftIcon className="size-4" />
            <span>Kembali ke Katalog Buah</span>
          </Button>
        </Link>
      </div>
    )
  }

  const isOutOfStock = product.stok <= 0
  const isLowStock = product.stok > 0 && product.stok <= 5
  const maxAvailable = product.stok

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(product.harga)

  const subtotalPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(product.harga * quantity)

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  const handleIncrease = () => {
    setQuantity((prev) => (maxAvailable > prev ? prev + 1 : prev))
  }

  return (
    <div className="min-h-screen bg-background pb-16">
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
        {/* Tombol Kembali ke Katalog */}
        <div className="mb-6">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 rounded-xl text-muted-foreground hover:text-foreground"
            >
              <ArrowLeftIcon className="size-4" />
              <span>Kembali ke Katalog Buah</span>
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {/* Galeri Gambar Buah */}
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border bg-muted shadow-xs">
            {product.fotoUrl ? (
              <Image
                src={product.fotoUrl}
                alt={product.nama}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`object-cover ${isOutOfStock ? "grayscale opacity-60" : ""}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                Foto Buah
              </div>
            )}

            {/* Lencana Status Stok pada Foto */}
            <div className="absolute top-4 right-4 z-10">
              {isOutOfStock ? (
                <Badge variant="destructive" className="gap-1 px-3 py-1 text-xs">
                  <XCircleIcon className="size-3.5" />
                  <span>Stok Habis</span>
                </Badge>
              ) : isLowStock ? (
                <Badge className="gap-1 bg-amber-500 px-3 py-1 text-xs text-white hover:bg-amber-600">
                  <AlertCircleIcon className="size-3.5" />
                  <span>Sisa {product.stok} {product.satuan}</span>
                </Badge>
              ) : (
                <Badge className="gap-1 bg-emerald-600 px-3 py-1 text-xs text-white hover:bg-emerald-700">
                  <CheckCircle2Icon className="size-3.5" />
                  <span>Stok Tersedia ({product.stok} {product.satuan})</span>
                </Badge>
              )}
            </div>
          </div>

          {/* Informasi Detail dan Aksi Pembelian */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="rounded-md font-medium">
                {product.kategori}
              </Badge>
              <span className="text-xs text-muted-foreground">
                Toko Buah Yura Sera
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {product.nama}
            </h1>

            {/* Harga Satuan */}
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">
                {formattedPrice}
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                / {product.satuan}
              </span>
            </div>

            {/* Deskripsi Khasiat & Kesegaran */}
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Deskripsi Buah
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/90 sm:text-base">
                {product.deskripsi}
              </p>
            </div>

            {/* Keunggulan Toko */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-y py-4">
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <SparklesIcon className="size-4 shrink-0 text-emerald-600" />
                <span>Garansi Manis & Segar</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <TruckIcon className="size-4 shrink-0 text-emerald-600" />
                <span>Pengiriman Cepat</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <ShieldCheckIcon className="size-4 shrink-0 text-emerald-600" />
                <span>Higienis & Terpilih</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <MessageCircleIcon className="size-4 shrink-0 text-emerald-600" />
                <span>Konfirmasi via WhatsApp</span>
              </div>
            </div>

            {/* Pengatur Kuantitas & Subtotal */}
            {!isOutOfStock ? (
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Atur Jumlah Pembelian:
                  </span>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleDecrease}
                      disabled={quantity <= 1}
                      className="size-9 rounded-xl border-border active:scale-95"
                      aria-label="Kurangi kuantitas"
                    >
                      <MinusIcon className="size-3.5" />
                    </Button>
                    <span className="min-w-10 text-center font-bold text-base">
                      {quantity} <span className="text-xs font-normal text-muted-foreground">{product.satuan}</span>
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleIncrease}
                      disabled={quantity >= maxAvailable}
                      className="size-9 rounded-xl border-border active:scale-95"
                      aria-label="Tambah kuantitas"
                    >
                      <PlusIcon className="size-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Subtotal Kalkulasi Dinamis */}
                <Card className="flex items-center justify-between rounded-2xl bg-emerald-50/70 p-4 dark:bg-emerald-950/20 border-emerald-600/20">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">
                      Subtotal Pembelian
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {quantity} {product.satuan} × {formattedPrice}
                    </span>
                  </div>
                  <span className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                    {subtotalPrice}
                  </span>
                </Card>

                {/* Tombol Aksi Tambah ke Keranjang */}
                <div className="pt-2">
                  <Button
                    onClick={() => {
                      addItem(
                        {
                          productId: product._id,
                          nama: product.nama,
                          harga: product.harga,
                          satuan: product.satuan,
                          stokMax: product.stok,
                          fotoUrl: product.fotoUrl,
                        },
                        quantity,
                      )
                    }}
                    className="w-full h-12 gap-2 rounded-2xl bg-emerald-600 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 active:scale-98"
                  >
                    <ShoppingBagIcon className="size-4" />
                    <span>Tambah ke Keranjang Belanja</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-destructive/20 bg-destructive/10 p-4 text-center">
                <p className="text-sm font-medium text-destructive">
                  Mohon maaf, stok buah ini sedang habis. Silakan pilih varian buah segar lainnya.
                </p>
                <Link href="/" className="mt-3 inline-block">
                  <Button variant="outline" size="sm" className="rounded-xl text-xs">
                    Lihat Buah Lainnya
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
