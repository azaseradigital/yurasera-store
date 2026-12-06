import { v } from "convex/values"
import { mutation } from "../../_generated/server"
import { internal } from "../../_generated/api"
import { requireAdmin } from "../../auth/private/helpers"

// Validator item pesanan (digunakan pada args mutation)
const orderItemArgsValidator = v.object({
  productId: v.id("products"),
  kuantitas: v.number(),
})

/**
 * Buat pesanan baru dari data formulir checkout pelanggan.
 *
 * Alur:
 * 1. Validasi setiap produk aktif & cukup stok.
 * 2. Buat nomor pesanan unik (YS-YYYYMMDD-XXXX).
 * 3. Simpan pesanan dengan snapshot harga masing-masing item.
 * 4. Potong stok produk (dalam satu transaksi via subtransaction).
 */
export const createOrder = mutation({
  args: {
    namaPelanggan: v.string(),
    nomorWhatsapp: v.string(),
    alamatPengiriman: v.string(),
    catatanPesanan: v.optional(v.string()),
    items: v.array(orderItemArgsValidator),
    metodePembayaran: v.union(v.literal("TRANSFER_MANUAL"), v.literal("COD")),
  },
  returns: v.object({
    nomorPesanan: v.string(),
    orderId: v.id("orders"),
  }),
  handler: async (ctx, args) => {
    // --- Validasi input dasar ---
    if (!args.namaPelanggan.trim()) throw new Error("Nama pelanggan wajib diisi")
    if (!args.nomorWhatsapp.trim()) throw new Error("Nomor WhatsApp wajib diisi")
    if (!args.alamatPengiriman.trim()) throw new Error("Alamat pengiriman wajib diisi")
    if (args.items.length === 0) throw new Error("Keranjang belanja kosong")

    // --- Baca dan validasi setiap produk ---
    const resolvedItems = []
    let subtotal = 0

    for (const item of args.items) {
      if (item.kuantitas <= 0) throw new Error("Kuantitas harus lebih dari 0")
      const product = await ctx.db.get(item.productId)
      if (!product) throw new Error(`Produk tidak ditemukan: ${item.productId}`)
      if (!product.isActive) throw new Error(`Produk "${product.nama}" tidak lagi tersedia`)
      if (product.stok < item.kuantitas) {
        throw new Error(
          `Stok "${product.nama}" tidak mencukupi. Tersedia: ${product.stok} ${product.satuan}`,
        )
      }
      const itemSubtotal = product.harga * item.kuantitas
      resolvedItems.push({
        productId: item.productId,
        nama: product.nama,
        harga: product.harga,
        satuan: product.satuan,
        kuantitas: item.kuantitas,
        subtotal: itemSubtotal,
      })
      subtotal += itemSubtotal
    }

    // --- Buat nomor pesanan unik ---
    const now = new Date()
    const dateStr = now
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "") // YYYYMMDD
    const random4 = String(Math.floor(Math.random() * 9000) + 1000) // 1000–9999
    const nomorPesanan = `YS-${dateStr}-${random4}`

    // --- Simpan pesanan ---
    const orderId = await ctx.db.insert("orders", {
      nomorPesanan,
      namaPelanggan: args.namaPelanggan.trim(),
      nomorWhatsapp: args.nomorWhatsapp.trim(),
      alamatPengiriman: args.alamatPengiriman.trim(),
      catatanPesanan: args.catatanPesanan?.trim() || undefined,
      items: resolvedItems,
      subtotal,
      ongkosKirim: undefined,
      totalPembayaran: subtotal, // ongkos kirim dikonfirmasi admin via WA
      metodePembayaran: args.metodePembayaran,
      statusPembayaran: "BELUM_DIKONFIRMASI",
      statusPesanan: "MENUNGGU_KONFIRMASI",
      waktuPesanan: Date.now(),
    })

    // --- Potong stok setiap produk ---
    for (const item of args.items) {
      await ctx.runMutation(internal.products.private.operations.decrementStock, {
        productId: item.productId,
        kuantitas: item.kuantitas,
      })
    }

    return { nomorPesanan, orderId }
  },
})

/**
 * Memperbarui status tahapan pemrosesan pesanan (Admin).
 * Jika status diubah menjadi DIBATALKAN, stok produk otomatis dikembalikan.
 */
export const updateOrderStatus = mutation({
  args: {
    orderId: v.id("orders"),
    statusPesanan: v.union(
      v.literal("MENUNGGU_KONFIRMASI"),
      v.literal("DIPROSES"),
      v.literal("DIKIRIM"),
      v.literal("SELESAI"),
      v.literal("DIBATALKAN"),
    ),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    const order = await ctx.db.get(args.orderId)
    if (!order) {
      throw new Error("Pesanan tidak ditemukan")
    }

    // Jika dibatalkan dan sebelumnya bukan dibatalkan, kembalikan stok produk
    if (args.statusPesanan === "DIBATALKAN" && order.statusPesanan !== "DIBATALKAN") {
      for (const item of order.items) {
        await ctx.runMutation(internal.products.private.operations.restoreStock, {
          productId: item.productId,
          kuantitas: item.kuantitas,
        })
      }
      await ctx.db.patch(order._id, {
        statusPesanan: "DIBATALKAN",
        statusPembayaran: "DIBATALKAN",
      })
      return null
    }

    await ctx.db.patch(order._id, {
      statusPesanan: args.statusPesanan,
    })
    return null
  },
})

/**
 * Memperbarui status verifikasi pembayaran pesanan (Admin).
 */
export const updatePaymentStatus = mutation({
  args: {
    orderId: v.id("orders"),
    statusPembayaran: v.union(
      v.literal("BELUM_DIKONFIRMASI"),
      v.literal("LUNAS"),
      v.literal("DIBATALKAN"),
    ),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    const order = await ctx.db.get(args.orderId)
    if (!order) {
      throw new Error("Pesanan tidak ditemukan")
    }

    await ctx.db.patch(order._id, {
      statusPembayaran: args.statusPembayaran,
    })
    return null
  },
})

/**
 * Memperbarui nominal ongkos kirim pesanan setelah koordinasi via WhatsApp (Admin).
 */
export const updateOngkosKirim = mutation({
  args: {
    orderId: v.id("orders"),
    ongkosKirim: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    if (args.ongkosKirim < 0) {
      throw new Error("Ongkos kirim tidak boleh bernilai negatif")
    }

    const order = await ctx.db.get(args.orderId)
    if (!order) {
      throw new Error("Pesanan tidak ditemukan")
    }

    const totalPembayaran = order.subtotal + args.ongkosKirim
    await ctx.db.patch(order._id, {
      ongkosKirim: args.ongkosKirim,
      totalPembayaran,
    })
    return null
  },
})
