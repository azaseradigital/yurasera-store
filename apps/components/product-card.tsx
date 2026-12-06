import Link from "next/link"
import { CheckCircle2Icon, AlertCircleIcon, XCircleIcon } from "lucide-react"

export interface ProductItem {
  _id: string
  nama: string
  kategori: string
  deskripsi: string
  harga: number
  satuan: "kg" | "gram" | "buah" | "paket"
  stok: number
  fotoUrl?: string
  isActive: boolean
}

interface ProductCardProps {
  product: ProductItem
  onAddToCart?: (product: ProductItem) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const isOutOfStock = product.stok <= 0
  const isLowStock = product.stok > 0 && product.stok <= 5

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(product.harga)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[17px] border border-[#e8eee8] bg-card shadow-[0_4px_15px_rgba(24,61,36,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* Wadah Foto Buah */}
      <div className="relative flex h-[140px] sm:h-[165px] w-full items-center justify-center bg-[#f8faf5] p-2.5 overflow-hidden">
        {product.fotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.fotoUrl}
            alt={product.nama}
            className={`h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105 ${
              isOutOfStock ? "grayscale opacity-50" : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-muted-foreground">
            Foto Buah
          </div>
        )}

        {/* Pill Status Stok / Kualitas */}
        <div className="absolute top-2 right-2 z-10">
          {isOutOfStock ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-2xs">
              <XCircleIcon className="size-2.5" />
              Habis
            </span>
          ) : isLowStock ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-2xs">
              <AlertCircleIcon className="size-2.5" />
              Sisa {product.stok}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#12804a] px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-white shadow-2xs">
              <CheckCircle2Icon className="size-2.5" />
              Segar
            </span>
          )}
        </div>
      </div>

      {/* Rincian Produk */}
      <div className="flex flex-1 flex-col p-3">
        <Link href={`/produk/${product._id}`} className="transition-colors hover:text-[#075b38]">
          <h3 className="line-clamp-1 text-xs sm:text-sm font-bold text-[#173b2a] dark:text-foreground">
            {product.nama}
          </h3>
        </Link>
        <span className="mt-0.5 text-[11px] sm:text-xs text-[#6c7d72]">
          1 {product.satuan}
        </span>

        <div className="my-2 sm:my-2.5 text-sm sm:text-base font-black text-[#075b38] dark:text-emerald-400">
          {formattedPrice}
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() => onAddToCart?.(product)}
          aria-label={isOutOfStock ? `${product.nama} stok habis` : `Tambah ${product.nama} ke keranjang`}
          className="mt-auto w-full cursor-pointer rounded-[9px] bg-[#075b38] py-2 px-1 text-center text-[11px] sm:text-xs font-bold text-white transition-colors hover:bg-[#0b7446] disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-500"
        >
          {isOutOfStock ? "Stok Habis" : "＋ Tambah ke Keranjang"}
        </button>
      </div>
    </article>
  )
}
