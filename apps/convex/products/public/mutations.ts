import { v } from "convex/values"
import { mutation } from "../../_generated/server"
import { requireAdmin } from "../../auth/private/helpers"

const categoryValidator = v.union(
  v.literal("Buah Lokal"),
  v.literal("Buah Impor"),
  v.literal("Paket Buah"),
)

const unitValidator = v.union(
  v.literal("kg"),
  v.literal("gram"),
  v.literal("buah"),
  v.literal("paket"),
)

/**
 * Menambahkan produk buah baru ke katalog toko (Admin).
 * Memvalidasi nama tidak kosong, harga > 0, dan stok >= 0.
 */
export const createProduct = mutation({
  args: {
    nama: v.string(),
    kategori: categoryValidator,
    deskripsi: v.string(),
    harga: v.number(),
    satuan: unitValidator,
    stok: v.number(),
    fotoUrl: v.optional(v.string()),
  },
  returns: v.id("products"),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    const trimmedNama = args.nama.trim()
    if (!trimmedNama) {
      throw new Error("Nama buah wajib diisi")
    }
    if (args.harga <= 0) {
      throw new Error("Harga buah harus lebih besar dari Rp 0")
    }
    if (args.stok < 0) {
      throw new Error("Stok awal buah tidak boleh bernilai negatif")
    }

    return await ctx.db.insert("products", {
      nama: trimmedNama,
      kategori: args.kategori,
      deskripsi: args.deskripsi.trim(),
      harga: args.harga,
      satuan: args.satuan,
      stok: args.stok,
      fotoUrl: args.fotoUrl?.trim() || "",
      isActive: true,
    })
  },
})

/**
 * Memperbarui data rincian produk buah yang sudah ada (Admin).
 */
export const updateProduct = mutation({
  args: {
    productId: v.id("products"),
    nama: v.string(),
    kategori: categoryValidator,
    deskripsi: v.string(),
    harga: v.number(),
    satuan: unitValidator,
    stok: v.number(),
    fotoUrl: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    const existing = await ctx.db.get(args.productId)
    if (!existing) {
      throw new Error("Produk buah tidak ditemukan")
    }

    const trimmedNama = args.nama.trim()
    if (!trimmedNama) {
      throw new Error("Nama buah wajib diisi")
    }
    if (args.harga <= 0) {
      throw new Error("Harga buah harus lebih besar dari Rp 0")
    }
    if (args.stok < 0) {
      throw new Error("Stok buah tidak boleh bernilai negatif")
    }

    await ctx.db.patch(args.productId, {
      nama: trimmedNama,
      kategori: args.kategori,
      deskripsi: args.deskripsi.trim(),
      harga: args.harga,
      satuan: args.satuan,
      stok: args.stok,
      fotoUrl: args.fotoUrl !== undefined ? args.fotoUrl.trim() : existing.fotoUrl,
      isActive: args.isActive !== undefined ? args.isActive : existing.isActive,
    })

    return null
  },
})

/**
 * Pembaruan stok cepat (Quick Update) langsung dari tabel inventaris (Admin).
 */
export const quickUpdateStock = mutation({
  args: {
    productId: v.id("products"),
    stok: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    if (args.stok < 0) {
      throw new Error("Kuantitas stok tidak boleh bernilai negatif")
    }

    const existing = await ctx.db.get(args.productId)
    if (!existing) {
      throw new Error("Produk buah tidak ditemukan")
    }

    await ctx.db.patch(args.productId, {
      stok: args.stok,
    })

    return null
  },
})

/**
 * Mengubah status aktif / arsip produk (Soft Delete) tanpa menghapus baris riwayat (Admin).
 */
export const toggleProductStatus = mutation({
  args: {
    productId: v.id("products"),
    isActive: v.boolean(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdmin(ctx)

    const existing = await ctx.db.get(args.productId)
    if (!existing) {
      throw new Error("Produk buah tidak ditemukan")
    }

    await ctx.db.patch(args.productId, {
      isActive: args.isActive,
    })

    return null
  },
})
