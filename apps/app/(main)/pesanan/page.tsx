"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SearchIcon, PackageSearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function PelacakanPage() {
  const router = useRouter()
  const [nomorPesanan, setNomorPesanan] = useState("")
  const [error, setError] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = nomorPesanan.trim().toUpperCase()
    if (!trimmed) {
      setError("Nomor pesanan tidak boleh kosong.")
      return
    }
    // Validasi format dasar YS-YYYYMMDD-XXXX
    if (!/^YS-\d{8}-\d{4}$/.test(trimmed)) {
      setError("Format nomor pesanan tidak valid. Contoh: YS-20261024-0001")
      return
    }
    setError("")
    router.push(`/pesanan/${trimmed}`)
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <main className="mx-auto max-w-md">
        {/* Ikon dan judul */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 mb-4">
            <PackageSearchIcon className="size-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Lacak Status Pesanan
          </h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Masukkan nomor pesanan yang Anda terima setelah checkout untuk melihat status terkini buah Anda.
          </p>
        </div>

        {/* Form pencarian */}
        <form onSubmit={handleSearch} className="space-y-3">
          <div>
            <Input
              type="text"
              value={nomorPesanan}
              onChange={(e) => {
                setNomorPesanan(e.target.value)
                if (error) setError("")
              }}
              placeholder="Contoh: YS-20261024-0001"
              className="h-12 rounded-xl text-center tracking-widest font-mono text-sm"
              aria-label="Nomor pesanan"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "pesanan-error" : undefined}
            />
            {error && (
              <p id="pesanan-error" role="alert" className="mt-1.5 text-xs text-destructive text-center">
                {error}
              </p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full h-12 gap-2 rounded-xl bg-emerald-600 font-bold text-white hover:bg-emerald-700"
          >
            <SearchIcon className="size-4" />
            Cari Status Pesanan
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Nomor pesanan tercantum di layar konfirmasi saat checkout atau dikirim melalui WhatsApp toko.
        </p>
      </main>
    </div>
  )
}
