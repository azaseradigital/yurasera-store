"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { useQuery } from "convex/react"
import {
  StoreIcon,
  SparklesIcon,
  CheckIcon,
  TruckIcon,
  PhoneCallIcon,
  ArrowRightIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import { ProductCard, type ProductItem } from "@/components/product-card"
import { Skeleton } from "@/components/ui/skeleton"
import { useCart } from "@/lib/cart-context"
import { getStoreWhatsappUrl } from "@/lib/site-config"

export type CategoryType = "Semua Kategori" | "Buah Lokal" | "Buah Segar" | "Paket Buah"

const CATEGORY_CARDS = [
  {
    title: "Buah Lokal",
    desc: "Pilihan nusantara →",
    img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=400&q=80",
    filterKey: "Buah Lokal" as CategoryType,
  },
  {
    title: "Buah Segar",
    desc: "Manis alami →",
    img: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=400&q=80",
    filterKey: "Buah Segar" as CategoryType,
  },
  {
    title: "Buah Potong",
    desc: "Praktis dinikmati →",
    img: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=400&q=80",
    filterKey: "Semua Kategori" as CategoryType,
  },
  {
    title: "Paket Buah",
    desc: "Untuk keluarga →",
    img: "https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=400&q=80",
    filterKey: "Paket Buah" as CategoryType,
  },
]

function HomeContent() {
  const { addItem } = useCart()
  const searchParams = useSearchParams()
  const urlQuery = searchParams.get("q") ?? ""

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("Semua Kategori")
  const [overrideQuery, setOverrideQuery] = useState<string | null>(null)

  const searchQuery = overrideQuery !== null ? overrideQuery : urlQuery

  const activeCategoryArg =
    selectedCategory === "Buah Lokal"
      ? "Buah Lokal"
      : selectedCategory === "Paket Buah"
        ? "Paket Buah"
        : undefined

  // Query Convex untuk katalog buah
  const paginatedData = useQuery(api.products.public.queries.listProducts, {
    paginationOpts: { numItems: 30, cursor: null },
    kategori: activeCategoryArg,
  })

  // Query Convex untuk pencarian
  const searchResults = useQuery(
    api.products.public.queries.searchProducts,
    searchQuery.trim().length > 0
      ? {
          namaQuery: searchQuery.trim(),
          kategori: activeCategoryArg,
        }
      : "skip"
  )

  // Query Convex untuk hero banner dinamis beranda
  const customHeroBanner = useQuery(api.settings.public.queries.getHeroBanner)
  const heroBannerImage =
    customHeroBanner ||
    "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=85"

  const isSearching = searchQuery.trim().length > 0
  const products: ProductItem[] = isSearching
    ? (searchResults as ProductItem[]) ?? []
    : (paginatedData?.page as ProductItem[]) ?? []

  const isLoading = isSearching ? searchResults === undefined : paginatedData === undefined

  const handleSelectCategory = (cat: CategoryType) => {
    setSelectedCategory(cat)
    const el = document.getElementById("produk")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const handleClearFilters = () => {
    setSelectedCategory("Semua Kategori")
    setOverrideQuery("")
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-background">
      {/* 1. Navigasi Sub-Kategori */}
      <nav className="border-b border-[#e8eee8] bg-white dark:bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-4 sm:gap-7 overflow-x-auto px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-bold text-[#173b2a] dark:text-foreground scrollbar-none whitespace-nowrap">
          <button
            type="button"
            onClick={() => handleSelectCategory("Semua Kategori")}
            className="flex items-center gap-1.5 rounded-full bg-[#075b38] px-4 py-2 text-white hover:bg-[#0b7446] transition-colors cursor-pointer shrink-0"
          >
            <span>☰</span>
            <span>Semua Kategori</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelectCategory("Semua Kategori")}
            className={`hover:text-[#12804a] transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "Semua Kategori" ? "text-[#075b38] underline underline-offset-4" : ""
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => handleSelectCategory("Buah Lokal")}
            className={`hover:text-[#12804a] transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "Buah Lokal" ? "text-[#075b38] underline underline-offset-4" : ""
            }`}
          >
            Buah Lokal
          </button>
          <button
            type="button"
            onClick={() => handleSelectCategory("Buah Segar")}
            className={`hover:text-[#12804a] transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "Buah Segar" ? "text-[#075b38] underline underline-offset-4" : ""
            }`}
          >
            Buah Segar
          </button>
          <button
            type="button"
            onClick={() => handleSelectCategory("Semua Kategori")}
            className="hover:text-[#12804a] transition-colors cursor-pointer shrink-0"
          >
            Buah Potong
          </button>
          <button
            type="button"
            onClick={() => handleSelectCategory("Paket Buah")}
            className={`hover:text-[#12804a] transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "Paket Buah" ? "text-[#075b38] underline underline-offset-4" : ""
            }`}
          >
            Paket Buah
          </button>
          <a
            href="#tentang"
            className="hover:text-[#12804a] transition-colors cursor-pointer shrink-0"
          >
            Tentang Kami
          </a>
          <a
            href="#kontak"
            className="hover:text-[#12804a] transition-colors cursor-pointer shrink-0"
          >
            Kontak
          </a>
        </div>
      </nav>

      {/* 2. Hero Section Gradasi Hangat */}
      <section className="overflow-hidden bg-gradient-to-r from-[#f0f7e8] via-[#fffdf5] to-[#e5f2d8] dark:from-[#082215] dark:via-background dark:to-[#082215] border-b border-[#e8eee8]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2 items-center gap-6 px-4 sm:px-6 py-8 sm:py-12">
          <div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-widest text-[#12804a] uppercase">
              <SparklesIcon className="size-4 shrink-0 text-[#12804a]" />
              <span>Pilihan segar setiap hari</span>
            </div>
            <h1 className="mt-3 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-[#075b38] dark:text-emerald-300">
              Buah Segar,<br />
              <span className="text-[#32834c]">Pilihan Terbaik</span><br />
              untuk Keluarga
            </h1>
            <p className="mt-3.5 max-w-md text-sm sm:text-base leading-relaxed text-[#476252] dark:text-neutral-300">
              Nikmati aneka buah lokal dan pilihan yang dipilih dengan cermat, untuk menemani kebutuhan buah segar keluarga Anda.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#produk"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ffc928] px-6 py-3.5 text-sm sm:text-base font-extrabold text-[#143e28] shadow-[0_5px_14px_rgba(246,215,106,0.35)] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Belanja Sekarang</span>
                <ArrowRightIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[240px] sm:min-h-[300px] items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroBannerImage}
              alt="Aneka buah segar pilihan"
              className="max-h-[260px] sm:max-h-[360px] w-full rounded-2xl object-contain drop-shadow-[0_18px_18px_rgba(49,83,42,0.14)]"
            />
            {/* Badge Artisanal Berputar */}
            <div className="absolute top-2 right-2 sm:right-6 flex size-20 sm:size-24 rotate-6 flex-col items-center justify-center rounded-full border border-[#e4edce] bg-[#fffdf0] text-center font-serif text-[11px] sm:text-xs font-bold leading-tight text-[#075b38] shadow-md">
              <span>Segar</span>
              <span>Alami</span>
              <span>Berkualitas</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bagian Kategori Buah */}
      <section id="kategori" className="py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-black text-[#075b38] dark:text-emerald-300">
              <SparklesIcon className="size-5 shrink-0 text-[#12804a]" />
              <span>Kategori Buah</span>
            </h2>
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-xs sm:text-sm font-bold text-[#12804a] hover:underline cursor-pointer"
            >
              Lihat semua →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {CATEGORY_CARDS.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectCategory(cat.filterKey)}
                className="group flex flex-col items-center rounded-2xl border border-[#edf2e8] bg-[#f3f7ee] dark:bg-card p-3 sm:p-4 text-center transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                <div className="h-20 sm:h-24 w-full overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <strong className="mt-2 text-xs sm:text-sm font-bold text-[#173b2a] dark:text-foreground">
                  {cat.title}
                </strong>
                <small className="text-[11px] text-[#6c7d72] mt-0.5">
                  {cat.desc}
                </small>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bagian Produk Unggulan */}
      <section id="produk" className="py-8 sm:py-10 border-t border-[#e8eee8] bg-[#fbfdfa] dark:bg-background/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#075b38] dark:text-emerald-300">
                ⭐ Produk Unggulan
              </h2>
              <p className="text-xs sm:text-sm text-[#6c7d72] mt-0.5">
                {isSearching
                  ? `Hasil pencarian untuk "${searchQuery}"`
                  : `Koleksi buah segar pilihan (${selectedCategory})`}
              </p>
            </div>

            {(isSearching || selectedCategory !== "Semua Kategori") && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-xs sm:text-sm font-bold text-[#12804a] hover:underline cursor-pointer self-start sm:self-auto"
              >
                Lihat semua produk →
              </button>
            )}
          </div>

          {/* Grid Produk Responsif (2 kolom mobile, 3 kolom tablet, 5 kolom desktop) */}
          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-3 rounded-2xl border p-3 bg-card">
                  <Skeleton className="aspect-square w-full rounded-xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full rounded-xl mt-2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="my-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#dfe7df] bg-white p-8 text-center shadow-xs">
              <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-[#f0f7e8] text-[#075b38]">
                <StoreIcon className="size-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#173b2a]">
                Produk Tidak Ditemukan
              </h3>
              <p className="mt-1 max-w-sm text-xs sm:text-sm text-[#6c7d72]">
                Produk yang Anda cari belum tersedia saat ini. Coba kata kunci lain atau lihat seluruh katalog buah segar kami.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-4 rounded-full bg-[#075b38] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b7446] cursor-pointer"
              >
                Tampilkan Semua Produk
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {products.map((fruit) => (
                <ProductCard
                  key={fruit._id}
                  product={fruit}
                  onAddToCart={(p) => {
                    addItem({
                      productId: p._id,
                      nama: p.nama,
                      harga: p.harga,
                      satuan: p.satuan,
                      stokMax: p.stok,
                      fotoUrl: p.fotoUrl,
                    })
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Banner Promo Kembar */}
      <section id="promo" className="py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Promo 1: Promo Spesial */}
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-[#ffedac] to-[#fff8dc] p-5 sm:p-7 shadow-xs">
              <div className="max-w-[240px]">
                <h3 className="text-lg sm:text-2xl font-black text-[#075b38]">
                  Promo Spesial
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#476252]">
                  Pilihan buah berkualitas untuk melengkapi gizi keluarga.
                </p>
                <a
                  href="#produk"
                  className="mt-3.5 inline-block rounded-[9px] bg-[#075b38] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b7446]"
                >
                  Lihat Promo →
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80"
                alt="Mangga segar"
                className="h-28 sm:h-32 w-32 sm:w-40 object-contain drop-shadow-sm shrink-0"
              />
            </div>

            {/* Promo 2: Pengiriman Praktis */}
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-[#e8f4df] to-[#f9fff4] p-5 sm:p-7 shadow-xs">
              <div className="max-w-[240px]">
                <h3 className="text-lg sm:text-2xl font-black text-[#075b38]">
                  Pengiriman Praktis
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#476252]">
                  Buah dikemas rapi dan higienis untuk perjalanan aman ke rumah Anda.
                </p>
                <a
                  href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin tanya ongkos kirim")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-block rounded-[9px] bg-[#075b38] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b7446]"
                >
                  Info Pengiriman →
                </a>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80"
                alt="Paket buah segar"
                className="h-28 sm:h-32 w-32 sm:w-40 object-contain drop-shadow-sm shrink-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pilar Keunggulan Layanan */}
      <div id="tentang" className="py-6 sm:py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#f4f8f0] dark:bg-card p-5 sm:p-6 md:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e3efd7] text-[#075b38]">
                <SparklesIcon className="size-5" />
              </div>
              <div>
                <strong className="block text-xs sm:text-sm font-bold text-[#075b38] dark:text-emerald-300">
                  Pilihan Buah Segar
                </strong>
                <small className="block text-[11px] text-[#6c7d72]">
                  Dipilih dengan cermat
                </small>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e3efd7] text-[#075b38]">
                <CheckIcon className="size-5" />
              </div>
              <div>
                <strong className="block text-xs sm:text-sm font-bold text-[#075b38] dark:text-emerald-300">
                  Kualitas Diperhatikan
                </strong>
                <small className="block text-[11px] text-[#6c7d72]">
                  Informasi produk jelas
                </small>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e3efd7] text-[#075b38]">
                <TruckIcon className="size-5" />
              </div>
              <div>
                <strong className="block text-xs sm:text-sm font-bold text-[#075b38] dark:text-emerald-300">
                  Pengiriman Praktis
                </strong>
                <small className="block text-[11px] text-[#6c7d72]">
                  Sesuai area layanan
                </small>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e3efd7] text-[#075b38]">
                <PhoneCallIcon className="size-5" />
              </div>
              <div>
                <strong className="block text-xs sm:text-sm font-bold text-[#075b38] dark:text-emerald-300">
                  Layanan Pelanggan
                </strong>
                <small className="block text-[11px] text-[#6c7d72]">
                  Siap membantu Anda
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <HomeContent />
    </Suspense>
  )
}
