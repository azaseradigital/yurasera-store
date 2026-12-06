import { v } from "convex/values"
import { internalMutation, internalQuery } from "../../_generated/server"

/**
 * Mengambil produk berdasarkan ID untuk kebutuhan internal
 * (misal: validasi stok saat checkout).
 */
export const getProductInternal = internalQuery({
  args: { productId: v.id("products") },
  returns: v.union(
    v.object({
      _id: v.id("products"),
      _creationTime: v.number(),
      nama: v.string(),
      kategori: v.union(
        v.literal("Buah Lokal"),
        v.literal("Buah Impor"),
        v.literal("Paket Buah"),
      ),
      deskripsi: v.string(),
      harga: v.number(),
      satuan: v.union(
        v.literal("kg"),
        v.literal("gram"),
        v.literal("buah"),
        v.literal("paket"),
      ),
      stok: v.number(),
      fotoUrl: v.optional(v.string()),
      isActive: v.boolean(),
    }),
    v.null(),
  ),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.productId)
  },
})

/**
 * Kurangi stok produk saat pesanan dibuat.
 * Dipanggil dari mutasi pembuatan order.
 */
export const decrementStock = internalMutation({
  args: {
    productId: v.id("products"),
    kuantitas: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.productId)
    if (!product) throw new Error(`Produk ${args.productId} tidak ditemukan`)
    if (product.stok < args.kuantitas) {
      throw new Error(
        `Stok produk "${product.nama}" tidak mencukupi. Stok tersedia: ${product.stok}`,
      )
    }
    await ctx.db.patch(args.productId, { stok: product.stok - args.kuantitas })
    return null
  },
})

/**
 * Kembalikan stok produk saat pesanan dibatalkan.
 */
export const restoreStock = internalMutation({
  args: {
    productId: v.id("products"),
    kuantitas: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.productId)
    if (!product) return null // produk mungkin sudah dihapus, lewati saja
    await ctx.db.patch(args.productId, { stok: product.stok + args.kuantitas })
    return null
  },
})
