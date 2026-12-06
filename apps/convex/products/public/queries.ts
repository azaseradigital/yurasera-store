import { paginationOptsValidator } from "convex/server"
import { v } from "convex/values"
import { query } from "../../_generated/server"

/**
 * Daftar produk aktif untuk katalog pelanggan.
 * Mendukung filter kategori opsional dan paginasi.
 */
export const listProducts = query({
  args: {
    paginationOpts: paginationOptsValidator,
    kategori: v.optional(
      v.union(
        v.literal("Buah Lokal"),
        v.literal("Buah Impor"),
        v.literal("Paket Buah"),
      ),
    ),
  },
  returns: v.any(), // PaginationResult dari Convex
  handler: async (ctx, args) => {
    if (args.kategori) {
      return await ctx.db
        .query("products")
        .withIndex("by_isActive_and_kategori", (q) =>
          q.eq("isActive", true).eq("kategori", args.kategori!),
        )
        .order("asc")
        .paginate(args.paginationOpts)
    }
    return await ctx.db
      .query("products")
      .withIndex("by_isActive", (q) => q.eq("isActive", true))
      .order("asc")
      .paginate(args.paginationOpts)
  },
})

/**
 * Pencarian teks produk buah berdasarkan nama.
 * Menggunakan search index Convex untuk respons < 500ms.
 */
export const searchProducts = query({
  args: {
    namaQuery: v.string(),
    kategori: v.optional(
      v.union(
        v.literal("Buah Lokal"),
        v.literal("Buah Impor"),
        v.literal("Paket Buah"),
      ),
    ),
  },
  returns: v.array(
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
  ),
  handler: async (ctx, args) => {
    if (!args.namaQuery.trim()) return []
    const results = await ctx.db
      .query("products")
      .withSearchIndex("search_nama", (q) => {
        let search = q.search("nama", args.namaQuery).eq("isActive", true)
        if (args.kategori) {
          search = q
            .search("nama", args.namaQuery)
            .eq("isActive", true)
            .eq("kategori", args.kategori)
        }
        return search
      })
      .take(30)
    return results
  },
})

/**
 * Detail satu produk berdasarkan ID.
 * Tersedia publik untuk halaman detail buah.
 */
export const getProduct = query({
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
 * Daftar seluruh produk (aktif maupun nonaktif) untuk tabel inventaris admin.
 */
export const listAdminProducts = query({
  args: {
    kategori: v.optional(
      v.union(
        v.literal("Buah Lokal"),
        v.literal("Buah Impor"),
        v.literal("Paket Buah"),
      ),
    ),
  },
  handler: async (ctx, args) => {
    const q = ctx.db.query("products")
    if (args.kategori) {
      return await q
        .withIndex("by_kategori", (query) => query.eq("kategori", args.kategori!))
        .take(100)
    }
    return await q.order("desc").take(100)
  },
})
