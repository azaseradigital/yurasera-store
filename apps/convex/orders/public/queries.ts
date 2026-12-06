import { v } from "convex/values"
import { query } from "../../_generated/server"
import { requireAdmin } from "../../auth/private/helpers"

/**
 * Cari pesanan berdasarkan nomor pesanan (publik — untuk halaman pelacakan).
 * Nomor pesanan bersifat unik, sehingga cukup menggunakan index by_nomorPesanan.
 */
export const getOrderByNomor = query({
  args: { nomorPesanan: v.string() },
  returns: v.union(
    v.object({
      _id: v.id("orders"),
      _creationTime: v.number(),
      nomorPesanan: v.string(),
      namaPelanggan: v.string(),
      nomorWhatsapp: v.string(),
      alamatPengiriman: v.string(),
      catatanPesanan: v.optional(v.string()),
      items: v.array(
        v.object({
          productId: v.id("products"),
          nama: v.string(),
          harga: v.number(),
          satuan: v.union(
            v.literal("kg"),
            v.literal("gram"),
            v.literal("buah"),
            v.literal("paket"),
          ),
          kuantitas: v.number(),
          subtotal: v.number(),
        }),
      ),
      subtotal: v.number(),
      ongkosKirim: v.optional(v.number()),
      totalPembayaran: v.number(),
      metodePembayaran: v.union(
        v.literal("TRANSFER_MANUAL"),
        v.literal("COD"),
      ),
      statusPembayaran: v.union(
        v.literal("BELUM_DIKONFIRMASI"),
        v.literal("LUNAS"),
        v.literal("DIBATALKAN"),
      ),
      statusPesanan: v.union(
        v.literal("MENUNGGU_KONFIRMASI"),
        v.literal("DIPROSES"),
        v.literal("DIKIRIM"),
        v.literal("SELESAI"),
        v.literal("DIBATALKAN"),
      ),
      waktuPesanan: v.number(),
    }),
    v.null(),
  ),
  handler: async (ctx, args) => {
    const trimmed = args.nomorPesanan.trim().toUpperCase()
    if (!trimmed) return null
    return await ctx.db
      .query("orders")
      .withIndex("by_nomorPesanan", (q) => q.eq("nomorPesanan", trimmed))
      .unique()
  },
})

/**
 * Mengambil daftar seluruh pesanan untuk dashboard admin.
 * Mendukung filter opsional berdasarkan status pesanan atau status pembayaran.
 */
export const listAdminOrders = query({
  args: {
    statusPesanan: v.optional(
      v.union(
        v.literal("MENUNGGU_KONFIRMASI"),
        v.literal("DIPROSES"),
        v.literal("DIKIRIM"),
        v.literal("SELESAI"),
        v.literal("DIBATALKAN"),
      ),
    ),
    statusPembayaran: v.optional(
      v.union(
        v.literal("BELUM_DIKONFIRMASI"),
        v.literal("LUNAS"),
        v.literal("DIBATALKAN"),
      ),
    ),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    if (args.statusPesanan) {
      return await ctx.db
        .query("orders")
        .withIndex("by_statusPesanan", (q) =>
          q.eq("statusPesanan", args.statusPesanan!),
        )
        .order("desc")
        .take(100)
    }
    if (args.statusPembayaran) {
      return await ctx.db
        .query("orders")
        .withIndex("by_statusPembayaran", (q) =>
          q.eq("statusPembayaran", args.statusPembayaran!),
        )
        .order("desc")
        .take(100)
    }
    return await ctx.db.query("orders").order("desc").take(100)
  },
})

/**
 * Agregasi laporan omzet dan analitik penjualan (Admin).
 * Hanya menghitung pesanan dengan statusPembayaran === 'LUNAS'.
 * Menerima timestamp 'now' dari client untuk menghindari pembacaan wall-clock dalam query.
 */
export const getSalesReport = query({
  args: {
    now: v.number(),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    // Ambil pesanan yang berstatus LUNAS
    const lunasOrders = await ctx.db
      .query("orders")
      .withIndex("by_statusPembayaran", (q) => q.eq("statusPembayaran", "LUNAS"))
      .take(200)

    const oneDayAgo = args.now - 24 * 60 * 60 * 1000
    const oneWeekAgo = args.now - 7 * 24 * 60 * 60 * 1000
    const oneMonthAgo = args.now - 30 * 24 * 60 * 60 * 1000

    let omzetHariIni = 0
    let omzetMingguIni = 0
    let omzetBulanIni = 0
    let totalOmzet = 0

    // Peta agregasi buah terlaris
    const fruitMap = new Map<
      string,
      {
        nama: string
        satuan: "kg" | "gram" | "buah" | "paket"
        totalKuantitas: number
        totalPenjualan: number
      }
    >()

    for (const order of lunasOrders) {
      const orderTotal = order.totalPembayaran
      totalOmzet += orderTotal

      if (order.waktuPesanan >= oneDayAgo) {
        omzetHariIni += orderTotal
      }
      if (order.waktuPesanan >= oneWeekAgo) {
        omzetMingguIni += orderTotal
      }
      if (order.waktuPesanan >= oneMonthAgo) {
        omzetBulanIni += orderTotal
      }

      // Akumulasi item buah terjual
      for (const item of order.items) {
        const key = item.nama
        const existing = fruitMap.get(key)
        if (existing) {
          existing.totalKuantitas += item.kuantitas
          existing.totalPenjualan += item.subtotal
        } else {
          fruitMap.set(key, {
            nama: item.nama,
            satuan: item.satuan,
            totalKuantitas: item.kuantitas,
            totalPenjualan: item.subtotal,
          })
        }
      }
    }

    // Urutkan buah terlaris berdasarkan kuantitas terbanyak
    const buahTerlaris = Array.from(fruitMap.values())
      .sort((a, b) => b.totalKuantitas - a.totalKuantitas)
      .slice(0, 10)

    // Urutkan transaksi lunas terbaru
    const transaksiTerbaru = [...lunasOrders]
      .sort((a, b) => b.waktuPesanan - a.waktuPesanan)
      .slice(0, 10)
      .map((o) => ({
        _id: o._id,
        nomorPesanan: o.nomorPesanan,
        namaPelanggan: o.namaPelanggan,
        totalPembayaran: o.totalPembayaran,
        metodePembayaran: o.metodePembayaran,
        waktuPesanan: o.waktuPesanan,
        itemCount: o.items.length,
      }))

    return {
      omzetHariIni,
      omzetMingguIni,
      omzetBulanIni,
      totalOmzet,
      totalTransaksiLunas: lunasOrders.length,
      buahTerlaris,
      transaksiTerbaru,
    }
  },
})
