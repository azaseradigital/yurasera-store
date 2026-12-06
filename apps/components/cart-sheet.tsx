"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ShoppingBagIcon,
  Trash2Icon,
  PlusIcon,
  MinusIcon,
  ArrowRightIcon,
  StoreIcon,
} from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCart } from "@/lib/cart-context"

export function CartSheet() {
  const { items, updateQuantity, removeItem, subtotal, isCartOpen, setIsCartOpen } =
    useCart()

  const formattedSubtotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(subtotal)

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md p-0">
        {/* Header Drawer */}
        <SheetHeader className="border-b px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50">
              <ShoppingBagIcon className="size-4" />
            </div>
            <div>
              <SheetTitle className="text-base font-bold text-foreground">
                Keranjang Belanja
              </SheetTitle>
              <p className="text-xs text-muted-foreground">
                {items.length === 0
                  ? "Belum ada buah dipilih"
                  : `${items.length} varian buah segar`}
              </p>
            </div>
          </div>
        </SheetHeader>

        {/* Konten Daftar Item Keranjang */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground mb-3">
              <StoreIcon className="size-7" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">
              Keranjang Masih Kosong
            </h3>
            <p className="mt-1 text-xs text-muted-foreground max-w-xs">
              Pilih aneka buah lokal dan impor segar dari katalog toko Yura Sera untuk mulai berbelanja.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCartOpen(false)}
              className="mt-4 rounded-xl text-xs border-emerald-600/30 text-emerald-700 hover:bg-emerald-50"
            >
              Mulai Pilih Buah
            </Button>
          </div>
        ) : (
          <ScrollArea className="flex-1 px-5 py-4">
            <div className="space-y-4">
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
                  <div
                    key={item.productId}
                    className="flex gap-3 rounded-2xl border p-3 bg-card shadow-xs transition-colors hover:border-emerald-600/30"
                  >
                    {/* Foto Thumbnail */}
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                      {item.fotoUrl ? (
                        <Image
                          src={item.fotoUrl}
                          alt={item.nama}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[10px] text-muted-foreground">
                          Foto
                        </div>
                      )}
                    </div>

                    {/* Informasi Item */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <h4 className="line-clamp-1 text-sm font-semibold text-foreground">
                            {item.nama}
                          </h4>
                          <span className="text-[11px] text-muted-foreground">
                            {itemPrice} / {item.satuan}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.productId)}
                          className="size-7 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Hapus ${item.nama}`}
                        >
                          <Trash2Icon className="size-3.5" />
                        </Button>
                      </div>

                      {/* Kontrol Kuantitas & Subtotal */}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 rounded-lg border bg-background p-0.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              updateQuantity(item.productId, item.kuantitas - 1)
                            }
                            className="size-6 rounded-md hover:bg-muted"
                            aria-label="Kurangi kuantitas"
                          >
                            <MinusIcon className="size-3" />
                          </Button>
                          <span className="min-w-6 text-center text-xs font-semibold">
                            {item.kuantitas}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              updateQuantity(item.productId, item.kuantitas + 1)
                            }
                            disabled={item.kuantitas >= item.stokMax}
                            className="size-6 rounded-md hover:bg-muted"
                            aria-label="Tambah kuantitas"
                          >
                            <PlusIcon className="size-3" />
                          </Button>
                        </div>
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          {itemTotal}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </ScrollArea>
        )}

        {/* Footer Drawer */}
        {items.length > 0 && (
          <SheetFooter className="border-t bg-muted/20 p-5 flex-col gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium">
                  Subtotal Belanja
                </span>
                <span className="text-base font-bold text-emerald-700 dark:text-emerald-400">
                  {formattedSubtotal}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                * Ongkos kirim dikonfirmasi via WhatsApp sesuai jarak pengiriman.
              </p>
            </div>

            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="w-full"
            >
              <Button className="w-full h-11 gap-2 rounded-xl bg-emerald-600 font-semibold text-white shadow-xs hover:bg-emerald-700 active:scale-98">
                <span>Lanjut ke Pembayaran</span>
                <ArrowRightIcon className="size-4" />
              </Button>
            </Link>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
