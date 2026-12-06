"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useQuery, useMutation } from "convex/react"
import {
  ShoppingBagIcon,
  SearchIcon,
  MessageCircleIcon,
  TruckIcon,
  EyeIcon,
  ArrowLeftIcon,
  AlertCircleIcon,
  CheckCircle2Icon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { Label } from "@/components/ui/label"

type StatusPesanan =
  | "MENUNGGU_KONFIRMASI"
  | "DIPROSES"
  | "DIKIRIM"
  | "SELESAI"
  | "DIBATALKAN"

type StatusPembayaran = "BELUM_DIKONFIRMASI" | "LUNAS" | "DIBATALKAN"

interface OrderItem {
  _id: Id<"orders">
  nomorPesanan: string
  namaPelanggan: string
  nomorWhatsapp: string
  alamatPengiriman: string
  catatanPesanan?: string
  items: Array<{
    productId: Id<"products">
    nama: string
    harga: number
    satuan: "kg" | "gram" | "buah" | "paket"
    kuantitas: number
    subtotal: number
  }>
  subtotal: number
  ongkosKirim?: number
  totalPembayaran: number
  metodePembayaran: "TRANSFER_MANUAL" | "COD"
  statusPembayaran: StatusPembayaran
  statusPesanan: StatusPesanan
  waktuPesanan: number
}

export default function AdminPesananPage() {
  const orders = useQuery(api.orders.public.queries.listAdminOrders, {})

  const updateOrderStatus = useMutation(api.orders.public.mutations.updateOrderStatus)
  const updatePaymentStatus = useMutation(api.orders.public.mutations.updatePaymentStatus)
  const updateOngkosKirim = useMutation(api.orders.public.mutations.updateOngkosKirim)

  // Filters & Search
  const [filterPesanan, setFilterPesanan] = useState<string>("Semua")
  const [filterPembayaran, setFilterPembayaran] = useState<string>("Semua")
  const [searchQuery, setSearchQuery] = useState("")

  // Detail Modal State
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [ongkirInput, setOngkirInput] = useState<string>("")
  const [isSavingOngkir, setIsSavingOngkir] = useState(false)

  // Format formatters
  const formatRupiah = (amount: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount)

  const formatDateTime = (timestamp: number) =>
    new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(timestamp))

  // Clean WhatsApp number to international format (628xxx)
  const cleanPhoneForWhatsApp = (phone: string): string => {
    let cleaned = phone.replace(/[^0-9]/g, "")
    if (cleaned.startsWith("0")) {
      cleaned = "62" + cleaned.slice(1)
    }
    return cleaned
  }

  // Generate direct WhatsApp link to customer
  const createWhatsAppLink = (order: OrderItem) => {
    const phone = cleanPhoneForWhatsApp(order.nomorWhatsapp)
    const totalFormat = formatRupiah(order.totalPembayaran)
    const metodeLabel =
      order.metodePembayaran === "TRANSFER_MANUAL" ? "Transfer Bank" : "COD (Bayar di Tempat)"

    const message = encodeURIComponent(
      `Halo Kak ${order.namaPelanggan}, kami dari Toko Buah Yura Sera ingin mengonfirmasi pesanan Anda:\n\n` +
      `Nomor Pesanan: ${order.nomorPesanan}\n` +
      `Total Belanja: ${totalFormat}\n` +
      `Metode: ${metodeLabel}\n` +
      `Alamat: ${order.alamatPengiriman}\n\n` +
      `Pesanan Kakak saat ini sedang kami siapkan. Jika ada patokan alamat atau jam pengantaran tertentu, mohon infokan ya Kak. Terima kasih!`
    )
    return `https://wa.me/${phone}?text=${message}`
  }

  // Quick Status Updates
  const handleStatusPesananChange = async (orderId: Id<"orders">, newStatus: StatusPesanan) => {
    try {
      await updateOrderStatus({ orderId, statusPesanan: newStatus })
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({ ...selectedOrder, statusPesanan: newStatus })
      }
    } catch {
      // ignore
    }
  }

  const handleStatusPembayaranChange = async (
    orderId: Id<"orders">,
    newStatus: StatusPembayaran
  ) => {
    try {
      await updatePaymentStatus({ orderId, statusPembayaran: newStatus })
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({ ...selectedOrder, statusPembayaran: newStatus })
      }
    } catch {
      // ignore
    }
  }

  // Save Ongkir
  const handleSaveOngkir = async () => {
    if (!selectedOrder) return
    const num = Number(ongkirInput)
    if (isNaN(num) || num < 0) return

    setIsSavingOngkir(true)
    try {
      await updateOngkosKirim({
        orderId: selectedOrder._id,
        ongkosKirim: num,
      })
      setSelectedOrder({
        ...selectedOrder,
        ongkosKirim: num,
        totalPembayaran: selectedOrder.subtotal + num,
      })
    } catch {
      // ignore
    } finally {
      setIsSavingOngkir(false)
    }
  }

  // Open Details Modal
  const openDetails = (order: OrderItem) => {
    setSelectedOrder(order)
    setOngkirInput(order.ongkosKirim != null ? String(order.ongkosKirim) : "")
    setIsDetailOpen(true)
  }

  // Filtered orders
  const filteredOrders = useMemo(() => {
    if (!orders) return []
    return (orders as OrderItem[]).filter((o) => {
      const matchPesanan =
        filterPesanan === "Semua" || o.statusPesanan === filterPesanan
      const matchPembayaran =
        filterPembayaran === "Semua" || o.statusPembayaran === filterPembayaran
      const query = searchQuery.trim().toLowerCase()
      const matchSearch =
        !query ||
        o.nomorPesanan.toLowerCase().includes(query) ||
        o.namaPelanggan.toLowerCase().includes(query) ||
        o.nomorWhatsapp.includes(query)

      return matchPesanan && matchPembayaran && matchSearch
    })
  }, [orders, filterPesanan, filterPembayaran, searchQuery])

  // Count summary metrics
  const stats = useMemo(() => {
    if (!orders) return { pending: 0, processing: 0, done: 0, total: 0 }
    const list = orders as OrderItem[]
    return {
      pending: list.filter((o) => o.statusPesanan === "MENUNGGU_KONFIRMASI").length,
      processing: list.filter((o) => o.statusPesanan === "DIPROSES" || o.statusPesanan === "DIKIRIM")
        .length,
      done: list.filter((o) => o.statusPesanan === "SELESAI").length,
      total: list.length,
    }
  }, [orders])

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header Halaman */}
      <div>
        <Link href="/admin">
          <Button
            variant="ghost"
            size="sm"
            className="mb-3 gap-1.5 rounded-xl text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeftIcon className="size-3.5" />
            <span>Kembali ke Beranda Admin</span>
          </Button>
        </Link>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Manajemen Pesanan Masuk
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Pantau pesanan pelanggan, verifikasi status pembayaran, dan hubungi pembeli langsung via WhatsApp.
            </p>
          </div>
        </div>
      </div>

      {/* Kartu Ringkasan Operasional */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Pesanan Mendesak (Menunggu Konfirmasi) */}
        <Card className={`rounded-2xl border p-4 shadow-xs transition-all ${
          stats.pending > 0
            ? "border-amber-500/50 bg-amber-50/50 dark:bg-amber-950/20"
            : ""
        }`}>
          <div className="flex items-center gap-3">
            <div className={`flex size-10 items-center justify-center rounded-xl ${
              stats.pending > 0
                ? "bg-amber-500 text-white animate-pulse"
                : "bg-muted text-muted-foreground"
            }`}>
              <AlertCircleIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Perlu Konfirmasi</p>
              <p className="text-xl font-bold text-foreground">
                {stats.pending} Pesanan
              </p>
            </div>
          </div>
        </Card>

        {/* Diproses & Dikirim */}
        <Card className="rounded-2xl border p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <TruckIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Sedang Berjalan</p>
              <p className="text-xl font-bold text-foreground">{stats.processing} Pesanan</p>
            </div>
          </div>
        </Card>

        {/* Pesanan Selesai */}
        <Card className="rounded-2xl border p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CheckCircle2Icon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Selesai Diterima</p>
              <p className="text-xl font-bold text-foreground">{stats.done} Pesanan</p>
            </div>
          </div>
        </Card>

        {/* Total Keseluruhan */}
        <Card className="rounded-2xl border p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <ShoppingBagIcon className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Seluruh Pesanan</p>
              <p className="text-xl font-bold text-foreground">{stats.total} Pesanan</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filter & Pencarian */}
      <Card className="rounded-3xl border p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          {/* Filter Status Pesanan */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { key: "Semua", label: "Semua Status" },
              { key: "MENUNGGU_KONFIRMASI", label: "Menunggu Konfirmasi" },
              { key: "DIPROSES", label: "Diproses" },
              { key: "DIKIRIM", label: "Dikirim" },
              { key: "SELESAI", label: "Selesai" },
              { key: "DIBATALKAN", label: "Dibatalkan" },
            ].map((st) => (
              <button
                key={st.key}
                type="button"
                onClick={() => setFilterPesanan(st.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  filterPesanan === st.key
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Kolom Pencarian */}
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor pesanan / nama..."
              className="h-9 pl-9 rounded-xl text-xs"
            />
          </div>
        </div>

        {/* Sub-filter Pembayaran */}
        <div className="flex items-center gap-2 pt-2 border-t text-xs">
          <span className="text-muted-foreground font-medium">Status Bayar:</span>
          {["Semua", "BELUM_DIKONFIRMASI", "LUNAS", "DIBATALKAN"].map((pay) => (
            <button
              key={pay}
              type="button"
              onClick={() => setFilterPembayaran(pay)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                filterPembayaran === pay
                  ? "bg-foreground text-background"
                  : "bg-muted/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {pay === "Semua"
                ? "Semua"
                : pay === "BELUM_DIKONFIRMASI"
                ? "Belum Dikonfirmasi"
                : pay === "LUNAS"
                ? "Lunas"
                : "Dibatalkan"}
            </button>
          ))}
        </div>
      </Card>

      {/* Tabel Pesanan Pelanggan */}
      <Card className="rounded-3xl border shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b text-muted-foreground uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Nomor Pesanan</th>
                <th className="py-3 px-4">Pelanggan</th>
                <th className="py-3 px-4">Item Buah</th>
                <th className="py-3 px-4">Total & Bayar</th>
                <th className="py-3 px-4">Tahapan Pengiriman</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders === undefined ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    <Skeleton className="h-10 w-full" />
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted-foreground">
                    <ShoppingBagIcon className="mx-auto size-8 mb-2 opacity-50" />
                    <p className="font-semibold text-foreground">Tidak Ada Pesanan Ditemukan</p>
                    <p className="mt-1 text-[11px]">
                      Pesanan pelanggan yang baru dibuat akan otomatis masuk ke daftar ini.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const waUrl = createWhatsAppLink(order)

                  return (
                    <tr
                      key={order._id}
                      className="transition-colors hover:bg-muted/30"
                    >
                      {/* Nomor Pesanan & Waktu */}
                      <td className="py-3 px-4">
                        <span className="font-mono font-bold text-foreground text-sm">
                          {order.nomorPesanan}
                        </span>
                        <p className="text-[11px] text-muted-foreground">
                          {formatDateTime(order.waktuPesanan)}
                        </p>
                      </td>

                      {/* Pelanggan & WhatsApp */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div>
                            <p className="font-semibold text-foreground text-sm">
                              {order.namaPelanggan}
                            </p>
                            <p className="text-[11px] text-muted-foreground font-mono">
                              {order.nomorWhatsapp}
                            </p>
                          </div>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
                            title="Buka obrolan WhatsApp dengan pembeli"
                          >
                            <MessageCircleIcon className="size-3.5" />
                          </a>
                        </div>
                      </td>

                      {/* Item Buah */}
                      <td className="py-3 px-4 max-w-[200px]">
                        <p className="line-clamp-2 text-muted-foreground text-[11px]">
                          {order.items.map((i) => `${i.nama} (${i.kuantitas} ${i.satuan})`).join(", ")}
                        </p>
                      </td>

                      {/* Total & Status Pembayaran */}
                      <td className="py-3 px-4">
                        <p className="font-bold text-foreground">
                          {formatRupiah(order.totalPembayaran)}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                            {order.metodePembayaran === "TRANSFER_MANUAL" ? "Transfer" : "COD"}
                          </Badge>
                          {order.statusPembayaran === "LUNAS" ? (
                            <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 text-[10px] px-1.5 py-0">
                              Lunas
                            </Badge>
                          ) : order.statusPembayaran === "DIBATALKAN" ? (
                            <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                              Batal
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 text-[10px] px-1.5 py-0">
                              Belum Lunas
                            </Badge>
                          )}
                        </div>
                      </td>

                      {/* Dropdown Status Pemrosesan Cepat */}
                      <td className="py-3 px-4">
                        <select
                          value={order.statusPesanan}
                          onChange={(e) =>
                            handleStatusPesananChange(order._id, e.target.value as StatusPesanan)
                          }
                          className="h-8 rounded-lg border border-input bg-background px-2 text-xs ring-offset-background font-medium focus:outline-hidden focus:ring-1 focus:ring-ring"
                        >
                          <option value="MENUNGGU_KONFIRMASI">Menunggu Konfirmasi</option>
                          <option value="DIPROSES">Diproses (Kemas)</option>
                          <option value="DIKIRIM">Dikirim Kurir</option>
                          <option value="SELESAI">Selesai</option>
                          <option value="DIBATALKAN">Dibatalkan</option>
                        </select>
                      </td>

                      {/* Aksi */}
                      <td className="py-3 px-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDetails(order)}
                          className="h-8 gap-1 rounded-lg text-xs"
                          aria-label={`Rincian pesanan ${order.nomorPesanan}`}
                        >
                          <EyeIcon className="size-3.5" />
                          <span>Rincian</span>
                        </Button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal Detail Pesanan */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-lg rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-foreground">
              Rincian Pesanan: {selectedOrder?.nomorPesanan}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Informasi lengkap pengiriman buah, verifikasi pembayaran, dan catatan pembeli.
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-4 py-2 text-xs">
              {/* Kontak Pemesan */}
              <div className="rounded-2xl border p-3.5 bg-muted/20 space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground text-sm">
                    {selectedOrder.namaPelanggan}
                  </span>
                  <a
                    href={createWhatsAppLink(selectedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    <MessageCircleIcon className="size-3.5" />
                    Kirim Pesan WhatsApp
                  </a>
                </div>
                <p className="text-muted-foreground">WhatsApp: {selectedOrder.nomorWhatsapp}</p>
                <p className="text-muted-foreground leading-relaxed">
                  Alamat: <span className="text-foreground">{selectedOrder.alamatPengiriman}</span>
                </p>
                {selectedOrder.catatanPesanan && (
                  <p className="text-amber-800 dark:text-amber-300 italic pt-1">
                    Catatan Toko: &ldquo;{selectedOrder.catatanPesanan}&rdquo;
                  </p>
                )}
              </div>

              {/* Daftar Buah yang Dipesan */}
              <div className="rounded-2xl border p-3.5 space-y-2">
                <p className="font-semibold text-foreground">Daftar Item Buah</p>
                <div className="divide-y">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between py-1.5 first:pt-0 last:pb-0">
                      <div>
                        <span className="font-medium text-foreground">{item.nama}</span>
                        <span className="text-muted-foreground ml-2">
                          ({item.kuantitas} {item.satuan} × {formatRupiah(item.harga)})
                        </span>
                      </div>
                      <span className="font-bold text-foreground">
                        {formatRupiah(item.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rincian Harga & Ongkir */}
              <div className="rounded-2xl border p-3.5 space-y-2 bg-muted/20">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal Buah:</span>
                  <span className="font-semibold text-foreground">
                    {formatRupiah(selectedOrder.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Atur Ongkos Kirim:</span>
                  <div className="flex items-center gap-1.5">
                    <Input
                      type="number"
                      min={0}
                      value={ongkirInput}
                      onChange={(e) => setOngkirInput(e.target.value)}
                      placeholder="0"
                      className="h-8 w-24 text-right rounded-lg text-xs font-mono"
                      disabled={isSavingOngkir}
                    />
                    <Button
                      size="sm"
                      onClick={handleSaveOngkir}
                      disabled={isSavingOngkir}
                      className="h-8 rounded-lg bg-emerald-600 text-white text-xs hover:bg-emerald-700"
                    >
                      {isSavingOngkir ? "..." : "Simpan"}
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between border-t pt-2 text-sm">
                  <span className="font-bold text-foreground">Total Tagihan:</span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                    {formatRupiah(selectedOrder.totalPembayaran)}
                  </span>
                </div>
              </div>

              {/* Pengaturan Status */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <Label className="text-[11px] font-semibold text-muted-foreground">
                    Status Pembayaran
                  </Label>
                  <select
                    value={selectedOrder.statusPembayaran}
                    onChange={(e) =>
                      handleStatusPembayaranChange(
                        selectedOrder._id,
                        e.target.value as StatusPembayaran
                      )
                    }
                    className="mt-1 flex h-9 w-full rounded-xl border border-input bg-background px-2.5 text-xs font-medium"
                  >
                    <option value="BELUM_DIKONFIRMASI">Belum Dikonfirmasi</option>
                    <option value="LUNAS">Lunas</option>
                    <option value="DIBATALKAN">Dibatalkan</option>
                  </select>
                </div>

                <div>
                  <Label className="text-[11px] font-semibold text-muted-foreground">
                    Tahapan Pesanan
                  </Label>
                  <select
                    value={selectedOrder.statusPesanan}
                    onChange={(e) =>
                      handleStatusPesananChange(
                        selectedOrder._id,
                        e.target.value as StatusPesanan
                      )
                    }
                    className="mt-1 flex h-9 w-full rounded-xl border border-input bg-background px-2.5 text-xs font-medium"
                  >
                    <option value="MENUNGGU_KONFIRMASI">Menunggu Konfirmasi</option>
                    <option value="DIPROSES">Diproses (Kemas)</option>
                    <option value="DIKIRIM">Dikirim Kurir</option>
                    <option value="SELESAI">Selesai</option>
                    <option value="DIBATALKAN">Dibatalkan</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDetailOpen(false)}
              className="rounded-xl text-xs w-full"
            >
              Tutup Rincian
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
