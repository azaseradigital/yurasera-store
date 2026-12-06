"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { useQuery, useMutation } from "convex/react"
import {
  ImageIcon,
  UploadIcon,
  CheckCircle2Icon,
  AlertCircleIcon,
  RotateCcwIcon,
  ExternalLinkIcon,
  SparklesIcon,
  XIcon,
  Loader2Icon,
  ShieldCheckIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"

export const DEFAULT_HERO_BANNER =
  "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=85"

/**
 * Mengompresi file gambar menggunakan HTML5 Canvas agar optimal saat disimpan ke database.
 * Membatasi lebar maksimal 1400px dan kualitas JPEG 0.82.
 */
function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("Gagal membaca berkas gambar"))
    reader.onload = (e) => {
      const img = document.createElement("img")
      img.onerror = () => reject(new Error("Format gambar tidak didukung"))
      img.onload = () => {
        const maxWidth = 1400
        const maxHeight = 900
        let { width, height } = img

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width)
          width = maxWidth
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height)
          height = maxHeight
        }

        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext("2d")
        if (!ctx) {
          resolve(e.target?.result as string)
          return
        }

        ctx.drawImage(img, 0, 0, width, height)
        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.82)
        resolve(compressedDataUrl)
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  })
}

export default function AdminBannerPage() {
  const currentBanner = useQuery(api.settings.public.queries.getHeroBanner)
  const updateHeroBanner = useMutation(api.settings.public.mutations.updateHeroBanner)
  const resetHeroBanner = useMutation(api.settings.public.mutations.resetHeroBanner)

  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [urlInput, setUrlInput] = useState("")
  const [isPending, setIsPending] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const activeBannerUrl = selectedImage ?? currentBanner ?? DEFAULT_HERO_BANNER
  const isCustomActive = Boolean(currentBanner)

  // Tangani pemilihan berkas gambar dari HP / komputer
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 8 * 1024 * 1024) {
      setMessage({ type: "error", text: "Ukuran berkas asli terlalu besar (maksimal 8MB)." })
      return
    }

    try {
      setIsPending(true)
      const compressed = await compressImageFile(file)
      setSelectedImage(compressed)
      setUrlInput("")
      setMessage(null)
    } catch {
      setMessage({ type: "error", text: "Gagal memproses berkas gambar. Silakan coba berkas lain." })
    } finally {
      setIsPending(false)
    }
  }

  // Terapkan URL manual
  const handleApplyUrl = () => {
    const trimmed = urlInput.trim()
    if (!trimmed) {
      setMessage({ type: "error", text: "Masukkan tautan URL foto gambar terlebih dahulu." })
      return
    }
    if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
      setMessage({ type: "error", text: "URL harus diawali dengan http:// atau https://" })
      return
    }
    setSelectedImage(trimmed)
    setMessage(null)
  }

  // Simpan foto banner ke Convex
  const handleSaveBanner = async () => {
    if (!selectedImage) {
      setMessage({ type: "error", text: "Pilih foto baru terlebih dahulu sebelum menyimpan." })
      return
    }

    try {
      setIsPending(true)
      await updateHeroBanner({ imageUrl: selectedImage })
      setSelectedImage(null)
      setUrlInput("")
      setMessage({
        type: "success",
        text: "Foto banner hero beranda berhasil diperbarui dan telah aktif di halaman depan!",
      })
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal menyimpan banner beranda.",
      })
    } finally {
      setIsPending(false)
    }
  }

  // Pulihkan ke foto bawaan
  const handleResetToDefault = async () => {
    if (!confirm("Apakah Anda yakin ingin mengembalikan foto banner ke gambar bawaan toko?")) {
      return
    }

    try {
      setIsPending(true)
      await resetHeroBanner()
      setSelectedImage(null)
      setUrlInput("")
      setMessage({
        type: "success",
        text: "Banner beranda berhasil dikembalikan ke foto bawaan standar toko.",
      })
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal mengembalikan banner ke bawaan.",
      })
    } finally {
      setIsPending(false)
    }
  }

  // Batalkan pemilihan berkas
  const handleCancelSelection = () => {
    setSelectedImage(null)
    setUrlInput("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    setMessage(null)
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header Halaman */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Pengaturan Banner Beranda
            </h1>
            <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 gap-1 text-[11px]">
              <ShieldCheckIcon className="size-3" />
              Tampilan Toko
            </Badge>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Kelola foto display buah utama pada bagian hero beranda toko Yura Sera secara mandiri.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl border bg-card px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shadow-2xs"
        >
          <ExternalLinkIcon className="size-3.5" />
          <span>Buka Beranda Toko</span>
        </Link>
      </div>

      {/* Notifikasi Status Pesan */}
      {message && (
        <div
          className={`flex items-start gap-3 rounded-2xl p-4 text-xs sm:text-sm transition-all ${
            message.type === "success"
              ? "border border-emerald-200 bg-emerald-50/90 text-emerald-800 dark:border-emerald-800/40 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "border border-red-200 bg-red-50/90 text-red-800 dark:border-red-800/40 dark:bg-red-950/40 dark:text-red-300"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2Icon className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
          ) : (
            <AlertCircleIcon className="size-5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
          )}
          <div className="flex-1">
            <p className="font-semibold">{message.type === "success" ? "Berhasil!" : "Perhatian"}</p>
            <p className="mt-0.5 leading-relaxed">{message.text}</p>
          </div>
          <button
            type="button"
            onClick={() => setMessage(null)}
            className="text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <XIcon className="size-4" />
          </button>
        </div>
      )}

      {/* Grid Konten Utama */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Formulir Penggantian Foto */}
        <div className="lg:col-span-5 space-y-5">
          <Card className="rounded-3xl border shadow-xs">
            <CardHeader className="pb-4">
              <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                <UploadIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
                Unggah Foto Banner Baru
              </CardTitle>
              <CardDescription className="text-xs">
                Pilih foto buah segar dari memori ponsel atau komputer untuk menggantikan banner beranda.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-0">
              {/* Pilihan Berkas */}
              <div className="space-y-2">
                <Label htmlFor="banner-file-input" className="text-xs font-semibold">
                  Pilih Berkas Foto (HP / Komputer)
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    ref={fileInputRef}
                    id="banner-file-input"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileChange}
                    disabled={isPending}
                    className="h-10 cursor-pointer rounded-xl text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-emerald-700 dark:file:bg-emerald-950/50 dark:file:text-emerald-300"
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Mendukung JPG, PNG, atau WebP. Gambar akan dikompresi otomatis demi kecepatan loading.
                </p>
              </div>

              {/* Opsi URL Alternatif */}
              <div className="space-y-2 pt-2 border-t">
                <Label htmlFor="banner-url-input" className="text-xs font-semibold">
                  Atau Gunakan Tautan URL Gambar
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="banner-url-input"
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    disabled={isPending}
                    className="h-9 rounded-xl text-xs"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleApplyUrl}
                    disabled={isPending || !urlInput.trim()}
                    className="rounded-xl text-xs shrink-0"
                  >
                    Pratinjau
                  </Button>
                </div>
              </div>

              {/* Tombol Aksi Simpan / Batal */}
              {selectedImage && (
                <div className="pt-3 border-t flex items-center gap-2">
                  <Button
                    type="button"
                    onClick={handleSaveBanner}
                    disabled={isPending}
                    className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs h-10 gap-2 shadow-xs"
                  >
                    {isPending ? (
                      <>
                        <Loader2Icon className="size-4 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2Icon className="size-4" />
                        <span>Terapkan Banner ke Beranda</span>
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleCancelSelection}
                    disabled={isPending}
                    className="rounded-xl text-xs h-10 text-muted-foreground hover:text-foreground"
                  >
                    Batal
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Opsi Reset ke Bawaan */}
          <Card className="rounded-3xl border shadow-xs bg-muted/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <RotateCcwIcon className="size-4 text-muted-foreground" />
                Kembalikan ke Foto Bawaan
              </CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Jika ingin menghapus foto kustom dan kembali memakai foto default rekomendasi desainer toko.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleResetToDefault}
                disabled={isPending || !isCustomActive}
                className="w-full rounded-xl text-xs gap-2 border-dashed text-muted-foreground hover:text-foreground"
              >
                <RotateCcwIcon className="size-3.5" />
                <span>Gunakan Banner Bawaan Toko</span>
              </Button>
              {!isCustomActive && (
                <p className="mt-2 text-[11px] text-center text-muted-foreground italic">
                  Saat ini toko sedang menggunakan banner bawaan standar.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Kolom Kanan: Pratinjau Tampilan Hero Beranda */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="rounded-3xl border shadow-xs overflow-hidden">
            <CardHeader className="pb-3 border-b bg-muted/30">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                    <ImageIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
                    Simulasi Tampilan Beranda
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Pratinjau bagaimana foto ini akan terlihat oleh pengunjung di halaman depan.
                  </CardDescription>
                </div>

                <Badge
                  variant={selectedImage ? "default" : isCustomActive ? "secondary" : "outline"}
                  className="rounded-full text-[11px] gap-1 px-3 py-1 font-semibold"
                >
                  <SparklesIcon className="size-3" />
                  {selectedImage
                    ? "Pratinjau Foto Baru (Belum Disimpan)"
                    : isCustomActive
                      ? "Banner Kustom Aktif"
                      : "Banner Bawaan Aktif"}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-4 sm:p-6 space-y-4">
              {/* Kotak Simulasi Hero Section */}
              <div className="relative rounded-2xl bg-gradient-to-r from-[#f0f7e8] via-[#fffdf5] to-[#e5f2d8] dark:from-emerald-950/40 dark:via-background dark:to-emerald-950/20 p-5 sm:p-8 border border-[#e4eed7] dark:border-border overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  {/* Teks Dummy Hero */}
                  <div className="md:col-span-6 space-y-2">
                    <span className="text-[10px] sm:text-xs font-bold text-[#12804a] dark:text-emerald-400 tracking-wider">
                      🌿 PILIHAN SEGAR SETIAP HARI
                    </span>
                    <h3 className="text-base sm:text-xl font-black text-[#143e28] dark:text-foreground leading-tight">
                      Buah Segar, Pilihan Terbaik untuk Keluarga
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#476252] dark:text-muted-foreground leading-relaxed line-clamp-2">
                      Nikmati aneka buah lokal dan impor yang dipilih dengan cermat untuk menemani kebutuhan Anda.
                    </p>
                    <div className="pt-2">
                      <span className="inline-block rounded-full bg-[#ffc928] px-4 py-1.5 text-[11px] font-extrabold text-[#143e28]">
                        Belanja Sekarang →
                      </span>
                    </div>
                  </div>

                  {/* Visual Gambar Hero dengan Badge */}
                  <div className="md:col-span-6 relative flex min-h-[180px] sm:min-h-[220px] items-center justify-center">
                    {currentBanner === undefined && !selectedImage ? (
                      <Skeleton className="h-44 w-full rounded-2xl" />
                    ) : (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activeBannerUrl}
                          alt="Pratinjau Banner Hero"
                          className="max-h-[200px] sm:max-h-[240px] w-full rounded-2xl object-contain drop-shadow-md transition-all duration-300"
                        />
                        {/* Badge Artisanal Berputar */}
                        <div className="absolute top-1 right-1 sm:right-3 flex size-16 sm:size-20 rotate-6 flex-col items-center justify-center rounded-full border border-[#e4edce] bg-[#fffdf0] text-center font-serif text-[9px] sm:text-[10px] font-bold leading-tight text-[#075b38] shadow-md pointer-events-none">
                          <span>Segar</span>
                          <span>Alami</span>
                          <span>Berkualitas</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Sumber Gambar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground pt-2">
                <span className="line-clamp-1 max-w-[400px]">
                  <strong>Sumber Gambar:</strong>{" "}
                  {selectedImage
                    ? "Berkas lokal yang baru dipilih (klik tombol Simpan untuk menerapkan)"
                    : isCustomActive
                      ? "Foto kustom dari database toko"
                      : "Foto bawaan rekomendasi (Unsplash)"}
                </span>

                {selectedImage && (
                  <span className="text-amber-600 dark:text-amber-400 font-semibold text-[11px] shrink-0">
                    * Perubahan belum disimpan
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
