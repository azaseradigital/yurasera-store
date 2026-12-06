"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  MessageCircleIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import { siteConfig, getStoreWhatsappUrl } from "@/lib/site-config"
import { useCart } from "@/lib/cart-context"

export function SiteHeader({ authenticated }: { authenticated: boolean }) {
  const { totalItems, setIsCartOpen } = useCart()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    if (trimmed) {
      router.push(`/?q=${encodeURIComponent(trimmed)}#produk`)
    } else {
      router.push("/#produk")
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e8eee8] bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex flex-col gap-3 py-2.5 px-4 sm:flex-row sm:h-20 sm:items-center sm:justify-between sm:gap-6 sm:py-0 sm:px-6 max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          {/* Identitas Toko Buah Resmi */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-95"
            aria-label="Yura Sera Beranda"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo_yurabuah.png"
              alt="Logo Yura Sera"
              className="size-11 sm:size-12 object-contain shrink-0 rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-[#075b38] leading-none uppercase">
                {siteConfig.name}
              </span>
              <span className="text-[11px] sm:text-xs italic text-[#52695a] font-medium mt-1">
                Buah Segar, Hidup Lebih Sehat
              </span>
            </div>
          </Link>

          {/* Aksi Mobile: Keranjang & Akun Singkat */}
          <div className="flex items-center gap-2 sm:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCartOpen(true)}
              className="relative size-10 rounded-full border-[#dfe7df] p-0 text-[#075b38]"
              aria-label={`Buka Keranjang (${totalItems} item)`}
            >
              <ShoppingCartIcon className="size-4.5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#ffc928] text-[11px] font-bold text-[#143e28] shadow-xs">
                  {totalItems}
                </span>
              )}
            </Button>
            {authenticated ? (
              <Link
                href="/account"
                className="flex size-10 items-center justify-center rounded-full bg-[#075b38] text-white"
                aria-label="Akun Saya"
              >
                <UserIcon className="size-4.5" />
              </Link>
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-[#075b38] px-3.5 py-1.5 text-xs font-bold text-white"
              >
                Masuk
              </Link>
            )}
          </div>
        </div>

        {/* Kolom Pencarian Oval Responsif */}
        <form
          onSubmit={handleSearch}
          className="relative flex w-full flex-1 max-w-md items-center overflow-hidden rounded-full border border-[#dfe7df] bg-background shadow-2xs focus-within:border-[#075b38]"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari buah favorit Anda..."
            className="w-full min-w-0 bg-transparent py-2.5 pl-4 pr-16 text-sm text-[#173b2a] outline-hidden placeholder:text-[#6c7d72]"
            aria-label="Cari produk buah"
          />
          <button
            type="submit"
            className="absolute right-1 top-1 bottom-1 flex items-center justify-center rounded-full bg-[#075b38] px-4 text-xs font-bold text-white transition-colors hover:bg-[#0b7446] cursor-pointer"
          >
            Cari
          </button>
        </form>

        {/* Navigasi Header Desktop */}
        <div className="hidden sm:flex sm:items-center sm:gap-3">
          <Link
            href="/pesanan"
            className="px-2 py-1 text-xs font-semibold text-[#52695a] hover:text-[#075b38] transition-colors"
          >
            Lacak Pesanan
          </Link>

          {/* Tombol Keranjang Belanja */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsCartOpen(true)}
            className="relative gap-2 rounded-full border-[#dfe7df] px-3.5 py-2 font-bold text-[#075b38] hover:bg-[#f3f7ee] cursor-pointer shadow-2xs"
            aria-label={`Buka Keranjang (${totalItems} item)`}
          >
            <ShoppingCartIcon className="size-4" />
            <span className="text-xs">Keranjang</span>
            <span className="flex size-5 items-center justify-center rounded-full bg-[#ffc928] text-[11px] font-bold text-[#143e28]">
              {totalItems}
            </span>
          </Button>

          <a
            href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin tanya stok buah")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
              className:
                "rounded-full text-[#075b38] hover:bg-[#f3f7ee]",
            })}
            aria-label="Hubungi WhatsApp Toko"
          >
            <MessageCircleIcon className="size-5" />
          </a>

          <ThemeToggle />

          {authenticated ? (
            <Link
              href="/account"
              className={buttonVariants({
                size: "sm",
                className:
                  "rounded-full bg-[#075b38] hover:bg-[#0b7446] text-xs font-bold text-white px-4 shadow-xs",
              })}
            >
              Akun Saya
            </Link>
          ) : (
            <Link
              href="/login"
              className={buttonVariants({
                size: "sm",
                className:
                  "rounded-full bg-[#075b38] hover:bg-[#0b7446] text-xs font-bold text-white px-4 shadow-xs",
              })}
            >
              Masuk
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
