import { v } from "convex/values"
import { query } from "../../_generated/server"

/**
 * Mengambil foto hero banner beranda yang sedang aktif.
 * Mengembalikan string URL / data base64 gambar atau null jika menggunakan bawaan.
 */
export const getHeroBanner = query({
  args: {},
  returns: v.union(v.string(), v.null()),
  handler: async (ctx) => {
    const setting = await ctx.db
      .query("storeSettings")
      .withIndex("by_key", (q) => q.eq("key", "hero_banner"))
      .first()

    return setting ? setting.value : null
  },
})

/**
 * Mengambil nilai konfigurasi toko berdasarkan kunci.
 */
export const getStoreSetting = query({
  args: {
    key: v.string(),
  },
  returns: v.union(v.string(), v.null()),
  handler: async (ctx, args) => {
    const setting = await ctx.db
      .query("storeSettings")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .first()

    return setting ? setting.value : null
  },
})
