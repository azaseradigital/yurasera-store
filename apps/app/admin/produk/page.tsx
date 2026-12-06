"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { useQuery, useMutation } from "convex/react"
import {
  PackageIcon,
  PlusIcon,
  SearchIcon,
  EditIcon,
  ArchiveIcon,
  RotateCcwIcon,
  AlertTriangleIcon,
  CheckIcon,
  XIcon,
  ArrowLeftIcon,
  BoxesIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"

type Kategori = "Buah Lokal" | "Buah Impor" | "Paket Buah"
type Satuan = "kg" | "gram" | "buah" | "paket"

interface ProductItem {
  _id: Id<"products">
  nama: string
  kategori: Kategori
  deskripsi: string
  harga: number
  satuan: Satuan
  stok: number
  fotoUrl?: string
  isActive: boolean
}

export default function AdminProdukPage() {
  // Query data produk untuk admin
  const products = useQuery(api.products.public.queries.listAdminProducts, {})

  // Mutasi CRUD produk
  const createProduct = useMutation(api.products.public.mutations.createProduct)
  const updateProduct = useMutation(api.products.public.mutations.updateProduct)
  const quickUpdateStock = useMutation(api.products.public.mutations.quickUpdateStock)
  const toggleProductStatus = useMutation(api.products.public.mutations.toggleProductStatus)

  // Filter & Search State
  const [selectedKategori, setSelectedKategori] = useState<string>("Semua")
  const [searchQuery, setSearchQuery] = useState("")

  // Quick Stock Editing State: map of productId -> newStockString
  const [editingStockId, setEditingStockId] = useState<string | null>(null)
  const [editingStockVal, setEditingStockVal] = useState<string>("")
  const [stockUpdating, setStockUpdating] = useState(false)

  // Modal Dialog Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)

  // Form Fields State
  const [nama, setNama] = useState("")
  const [kategori, setKategori] = useState<Kategori>("Buah Lokal")
  const [harga, setHarga] = useState<string>("")
  const [satuan, setSatuan] = useState<Satuan>("kg")
  const [stok, setStok] = useState<string>("")
  const [fotoUrl, setFotoUrl] = useState("")
  const [deskripsi, setDeskripsi] = useState("")
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Tangani unggah foto langsung dari HP / komputer
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 3 * 1024 * 1024) {
      setFormErrors((prev) => ({ ...prev, foto: "Ukuran foto maksimal 3MB" }))
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string
      setFotoUrl(dataUrl)
      setFormErrors((prev) => {
        const next = { ...prev }
        delete next.foto
        return next
      })
    }
    reader.readAsDataURL(file)
  }

  // Buka modal untuk tambah baru
  const handleOpenAddModal = () => {
    setEditingProduct(null)
    setNama("")
    setKategori("Buah Lokal")
    setHarga("")
    setSatuan("kg")
    setStok("10")
    setFotoUrl("")
    setDeskripsi("")
    setFormErrors({})
    setIsDialogOpen(true)
  }

  // Buka modal untuk ubah produk yang ada
  const handleOpenEditModal = (p: ProductItem) => {
    setEditingProduct(p)
    setNama(p.nama)
    setKategori(p.kategori)
    setHarga(String(p.harga))
    setSatuan(p.satuan)
    setStok(String(p.stok))
    setFotoUrl(p.fotoUrl ?? "")
    setDeskripsi(p.deskripsi ?? "")
    setFormErrors({})
    setIsDialogOpen(true)
  }

  // Validasi form tambah/ubah
  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!nama.trim()) {
      errors.nama = "Nama buah wajib diisi"
    }
    const hargaNum = Number(harga)
    if (!harga || isNaN(hargaNum) || hargaNum <= 0) {
      errors.harga = "Harga buah harus lebih besar dari Rp 0"
    }
    const stokNum = Number(stok)
    if (stok === "" || isNaN(stokNum) || stokNum < 0) {
      errors.stok = "Stok buah tidak boleh bernilai negatif"
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Submit form tambah / ubah
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const hargaNum = Number(harga)
      const stokNum = Number(stok)

      if (editingProduct) {
        await updateProduct({
          productId: editingProduct._id,
          nama: nama.trim(),
          kategori,
          deskripsi: deskripsi.trim(),
          harga: hargaNum,
          satuan,
          stok: stokNum,
          fotoUrl: fotoUrl.trim() || undefined,
        })
      } else {
        await createProduct({
          nama: nama.trim(),
          kategori,
          deskripsi: deskripsi.trim(),
          harga: hargaNum,
          satuan,
          stok: stokNum,
          fotoUrl: fotoUrl.trim() || undefined,
        })
      }
      setIsDialogOpen(false)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Gagal menyimpan data buah"
      setFormErrors({ submit: msg })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Quick Stock Update
  const startEditStock = (p: ProductItem) => {
    setEditingStockId(p._id)
    setEditingStockVal(String(p.stok))
  }

  const cancelEditStock = () => {
    setEditingStockId(null)
    setEditingStockVal("")
  }

  const saveEditStock = async (productId: Id<"products">) => {
    const valNum = Number(editingStockVal)
    if (isNaN(valNum) || valNum < 0) {
      return
    }
    setStockUpdating(true)
    try {
      await quickUpdateStock({
        productId,
        stok: valNum,
      })
      setEditingStockId(null)
    } catch {
      // keep editing state on error
    } finally {
      setStockUpdating(false)
    }
  }

  // Toggle status aktif/arsip (Soft Delete)
  const handleToggleStatus = async (productId: Id<"products">, currentStatus: boolean) => {
    try {
      await toggleProductStatus({
        productId,
        isActive: !currentStatus,
      })
    } catch {
      // ignore
    }
  }

  // Filter produk berdasarkan kategori dan pencarian
  const filteredProducts = useMemo(() => {
    if (!products) return []
    return products.filter((p) => {
      const matchKategori =
        selectedKategori === "Semua" || p.kategori === selectedKategori
      const matchSearch =
        !searchQuery.trim() ||
        p.nama.toLowerCase().includes(searchQuery.toLowerCase().trim())
      return matchKategori && matchSearch
    })
  }, [products, selectedKategori, searchQuery])

  // Hitung ringkasan statistik
  const stats = useMemo(() => {
    if (!products) return { total: 0, lowStock: 0, inactive: 0 }
    return {
      total: products.length,
      lowStock: products.filter((p) => p.isActive && p.stok < 5).length,
      inactive: products.filter((p) => !p.isActive).length,
    }
  }, [products])

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val)

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Tombol kembali & Judul Halaman */}
      <div>
        <Link href="/admin">
          <Button variant="ghost" size="sm" className="mb-3 gap-1.5 rounded-xl text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeftIcon className="size-3.5" />
            <span>Kembali ke Beranda Admin</span>
          </Button>
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Manajemen Inventaris Buah
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Kelola daftar buah, perbarui stok secara cepat, dan sesuaikan harga jual etalase.
            </p>
          </div>
          <Button
            onClick={handleOpenAddModal}
            className="gap-2 rounded-2xl bg-emerald-600 font-bold text-white shadow-xs hover:bg-emerald-700"
          >
            <PlusIcon className="size-4" />
            <span>Tambah Buah Baru</span>
          </Button>
        </div>
      </div>

      {/* Ringkasan Statistik Singkat */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="rounded-2xl border p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <BoxesIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Buah Terdaftar</p>
              <p className="text-xl font-bold text-foreground">{stats.total} Produk</p>
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <AlertTriangleIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Stok Menipis (&lt; 5)</p>
              <p className="text-xl font-bold text-amber-700 dark:text-amber-400">
                {stats.lowStock} Produk
              </p>
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <ArchiveIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Produk Diarsipkan</p>
              <p className="text-xl font-bold text-muted-foreground">{stats.inactive} Produk</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Kategori & Pencarian */}
      <Card className="rounded-3xl border p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {["Semua", "Buah Lokal", "Buah Impor", "Paket Buah"].map((kat) => (
              <button
                key={kat}
                type="button"
                onClick={() => setSelectedKategori(kat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedKategori === kat
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {kat}
              </button>
            ))}
          </div>

          {/* Kolom Pencarian */}
          <div className="relative w-full sm:w-64">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama buah..."
              className="h-9 pl-9 rounded-xl text-xs"
            />
          </div>
        </div>
      </Card>

      {/* Tabel Inventaris Buah */}
      <Card className="rounded-3xl border shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b text-muted-foreground uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Buah</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Harga Jual</th>
                <th className="py-3 px-4">Sisa Stok</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products === undefined ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    <Skeleton className="h-10 w-full" />
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted-foreground">
                    <PackageIcon className="mx-auto size-8 mb-2 opacity-50" />
                    <p className="font-semibold text-foreground">Tidak Ada Buah Ditemukan</p>
                    <p className="mt-1 text-[11px]">
                      Sesuaikan kata kunci pencarian atau tambah buah baru ke katalog.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const isEditingStock = editingStockId === p._id
                  const isLow = p.stok > 0 && p.stok < 5
                  const isOut = p.stok === 0

                  return (
                    <tr
                      key={p._id}
                      className={`transition-colors hover:bg-muted/30 ${
                        !p.isActive ? "opacity-60 bg-muted/10" : ""
                      }`}
                    >
                      {/* Foto & Nama */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative size-10 shrink-0 overflow-hidden rounded-xl bg-muted">
                            {p.fotoUrl ? (
                              <Image
                                src={p.fotoUrl}
                                alt={p.nama}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex size-full items-center justify-center text-[10px] text-muted-foreground">
                                Foto
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-foreground text-sm line-clamp-1">
                              {p.nama}
                            </p>
                            <p className="text-[11px] text-muted-foreground line-clamp-1">
                              {p.deskripsi || "Tanpa deskripsi"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Kategori */}
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-[10px] rounded-lg">
                          {p.kategori}
                        </Badge>
                      </td>

                      {/* Harga & Satuan */}
                      <td className="py-3 px-4 font-semibold text-foreground">
                        {formatRupiah(p.harga)}{" "}
                        <span className="text-[11px] font-normal text-muted-foreground">
                          / {p.satuan}
                        </span>
                      </td>

                      {/* Sisa Stok dengan Quick Update */}
                      <td className="py-3 px-4">
                        {isEditingStock ? (
                          <div className="flex items-center gap-1.5">
                            <Input
                              type="number"
                              min={0}
                              value={editingStockVal}
                              onChange={(e) => setEditingStockVal(e.target.value)}
                              className="h-8 w-20 text-center rounded-lg font-mono text-xs"
                              disabled={stockUpdating}
                            />
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => saveEditStock(p._id)}
                              disabled={stockUpdating}
                              className="size-8 rounded-lg text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                              title="Simpan Stok"
                              aria-label="Simpan stok"
                            >
                              <CheckIcon className="size-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={cancelEditStock}
                              disabled={stockUpdating}
                              className="size-8 rounded-lg text-muted-foreground hover:bg-muted"
                              title="Batal"
                              aria-label="Batal ubah stok"
                            >
                              <XIcon className="size-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEditStock(p as ProductItem)}
                              className="font-bold font-mono text-sm hover:underline cursor-pointer"
                              title="Klik untuk ubah stok cepat"
                            >
                              {p.stok} {p.satuan}
                            </button>
                            {isOut ? (
                              <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                                Habis
                              </Badge>
                            ) : isLow ? (
                              <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 text-[10px] px-1.5 py-0">
                                Menipis
                              </Badge>
                            ) : null}
                          </div>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        {p.isActive ? (
                          <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 text-[10px]">
                            Aktif
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-muted-foreground text-[10px]">
                            Diarsipkan
                          </Badge>
                        )}
                      </td>

                      {/* Aksi */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenEditModal(p as ProductItem)}
                            className="h-8 gap-1 rounded-lg text-xs"
                            aria-label={`Ubah data ${p.nama}`}
                          >
                            <EditIcon className="size-3.5" />
                            <span className="hidden sm:inline">Ubah</span>
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleStatus(p._id, p.isActive)}
                            className={`h-8 gap-1 rounded-lg text-xs ${
                              p.isActive
                                ? "text-amber-600 hover:text-amber-700 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                                : "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                            }`}
                            title={p.isActive ? "Arsipkan buah ini" : "Aktifkan kembali buah ini"}
                            aria-label={p.isActive ? `Arsipkan ${p.nama}` : `Aktifkan ${p.nama}`}
                          >
                            {p.isActive ? (
                              <>
                                <ArchiveIcon className="size-3.5" />
                                <span className="hidden sm:inline">Arsipkan</span>
                              </>
                            ) : (
                              <>
                                <RotateCcwIcon className="size-3.5" />
                                <span className="hidden sm:inline">Aktifkan</span>
                              </>
                            )}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal Formulir Tambah / Ubah Buah */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-foreground">
              {editingProduct ? "Ubah Data Buah" : "Tambah Buah Baru"}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {editingProduct
                ? "Sesuaikan harga, stok, atau rincian buah di etalase toko."
                : "Masukkan rincian buah segar baru untuk ditampilkan kepada pelanggan."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleFormSubmit} className="space-y-4 py-2">
            {formErrors.submit && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
                {formErrors.submit}
              </div>
            )}

            {/* Nama Buah */}
            <div>
              <Label htmlFor="form-nama" className="text-xs font-semibold">
                Nama Buah <span className="text-destructive">*</span>
              </Label>
              <Input
                id="form-nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Mangga Harum Manis Super"
                className="mt-1 h-10 rounded-xl text-xs"
              />
              {formErrors.nama && (
                <p className="mt-1 text-[11px] text-destructive">{formErrors.nama}</p>
              )}
            </div>

            {/* Kategori */}
            <div>
              <Label htmlFor="form-kategori" className="text-xs font-semibold">
                Kategori Buah <span className="text-destructive">*</span>
              </Label>
              <select
                id="form-kategori"
                value={kategori}
                onChange={(e) => setKategori(e.target.value as Kategori)}
                className="mt-1 flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-xs ring-offset-background focus:outline-hidden focus:ring-2 focus:ring-ring"
              >
                <option value="Buah Lokal">Buah Lokal</option>
                <option value="Buah Impor">Buah Impor</option>
                <option value="Paket Buah">Paket Buah</option>
              </select>
            </div>

            {/* Grid Harga & Satuan */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="form-harga" className="text-xs font-semibold">
                  Harga Jual (Rp) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="form-harga"
                  type="number"
                  min={1}
                  value={harga}
                  onChange={(e) => setHarga(e.target.value)}
                  placeholder="Contoh: 35000"
                  className="mt-1 h-10 rounded-xl text-xs font-mono"
                />
                {formErrors.harga && (
                  <p className="mt-1 text-[11px] text-destructive">{formErrors.harga}</p>
                )}
              </div>

              <div>
                <Label htmlFor="form-satuan" className="text-xs font-semibold">
                  Satuan Jual <span className="text-destructive">*</span>
                </Label>
                <select
                  id="form-satuan"
                  value={satuan}
                  onChange={(e) => setSatuan(e.target.value as Satuan)}
                  className="mt-1 flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-xs ring-offset-background focus:outline-hidden focus:ring-2 focus:ring-ring"
                >
                  <option value="kg">kg (Kilogram)</option>
                  <option value="gram">gram</option>
                  <option value="buah">buah (Butir)</option>
                  <option value="paket">paket (Hampers)</option>
                </select>
              </div>
            </div>

            {/* Stok Awal */}
            <div>
              <Label htmlFor="form-stok" className="text-xs font-semibold">
                Kuantitas Stok <span className="text-destructive">*</span>
              </Label>
              <Input
                id="form-stok"
                type="number"
                min={0}
                value={stok}
                onChange={(e) => setStok(e.target.value)}
                placeholder="Contoh: 25"
                className="mt-1 h-10 rounded-xl text-xs font-mono"
              />
              {formErrors.stok && (
                <p className="mt-1 text-[11px] text-destructive">{formErrors.stok}</p>
              )}
            </div>

            {/* Unggah Foto Buah (Dari HP / Komputer) */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                Foto Buah (Ambil dari HP / Komputer)
              </Label>
              <div className="flex items-center gap-3">
                {fotoUrl ? (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={fotoUrl} alt="Preview Foto" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setFotoUrl("")}
                      className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-red-600 text-white shadow-xs hover:bg-red-700 cursor-pointer"
                      title="Hapus Foto"
                    >
                      <XIcon className="size-3" />
                    </button>
                  </div>
                ) : null}
                <div className="flex-1">
                  <Input
                    id="form-foto-file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="h-10 cursor-pointer rounded-xl text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-emerald-700 dark:file:bg-emerald-950/50 dark:file:text-emerald-300"
                  />
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Pilih file dari galeri ponsel atau komputer Anda (JPG, PNG, WebP)
                  </p>
                </div>
              </div>
              {formErrors.foto && (
                <p className="text-[11px] text-destructive">{formErrors.foto}</p>
              )}
            </div>

            {/* Deskripsi */}
            <div>
              <Label htmlFor="form-deskripsi" className="text-xs font-semibold">
                Deskripsi Buah
              </Label>
              <Textarea
                id="form-deskripsi"
                rows={2}
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Keterangan rasa, tingkat kematangan, atau asal buah..."
                className="mt-1 rounded-xl text-xs resize-none"
              />
            </div>

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="rounded-xl text-xs"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700"
              >
                {isSubmitting
                  ? "Menyimpan..."
                  : editingProduct
                  ? "Simpan Perubahan"
                  : "Tambahkan Buah"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  )
}
