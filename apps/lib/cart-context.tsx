"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export interface CartItem {
  productId: string
  nama: string
  harga: number
  satuan: "kg" | "gram" | "buah" | "paket"
  kuantitas: number
  stokMax: number
  fotoUrl?: string
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "kuantitas">, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = "yura_sera_cart_v1"

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Baca keranjang dari localStorage saat client mount
  useEffect(() => {
    let active = true
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      if (stored && active) {
        const parsed = JSON.parse(stored)
        queueMicrotask(() => {
          if (active) {
            setItems(parsed)
            setIsHydrated(true)
          }
        })
        return
      }
    } catch {
      // fallback jika localStorage dibatasi
    }
    queueMicrotask(() => {
      if (active) setIsHydrated(true)
    })
    return () => {
      active = false
    }
  }, [])

  // Simpan keranjang ke localStorage setiap kali items berubah
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
      } catch {
        // tangani kuota penyimpanan
      }
    }
  }, [items, isHydrated])

  const addItem = (item: Omit<CartItem, "kuantitas">, quantity = 1) => {
    if (item.stokMax <= 0) return

    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId)
      if (existing) {
        const nextQty = Math.min(existing.kuantitas + quantity, item.stokMax)
        return prev.map((i) =>
          i.productId === item.productId ? { ...i, kuantitas: nextQty } : i,
        )
      }
      const initialQty = Math.min(quantity, item.stokMax)
      return [...prev, { ...item, kuantitas: initialQty }]
    })
    setIsCartOpen(true)
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }
    setItems((prev) =>
      prev.map((i) => {
        if (i.productId === productId) {
          const validQty = Math.min(quantity, i.stokMax)
          return { ...i, kuantitas: validQty }
        }
        return i
      }),
    )
  }

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId))
  }

  const clearCart = () => {
    setItems([])
    try {
      localStorage.removeItem(CART_STORAGE_KEY)
    } catch {
      // noop
    }
  }

  const totalItems = items.reduce((sum, item) => sum + item.kuantitas, 0)
  const subtotal = items.reduce((sum, item) => sum + item.harga * item.kuantitas, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
        subtotal,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
