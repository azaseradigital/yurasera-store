import { v } from "convex/values"
import { mutation } from "../../_generated/server"
import { requireAdmin } from "../../auth/private/helpers"

/**
 * Memperbarui foto hero banner utama beranda toko (Khusus Admin).
 * Menerima URL foto atau data base64 gambar beresolusi optimal.
 */
export const updateHeroBanner = mutation({
  args: {
    imageUrl: v.string(),
  },
  returns: v.string(),
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx)

    const trimmedUrl = args.imageUrl.trim()
    if (!trimmedUrl) {
      throw new Error("Foto banner tidak boleh kosong")
    }

    // Validasi format: harus berawalan data:image/ atau http(s)://
    if (
      !trimmedUrl.startsWith("data:image/") &&
      !trimmedUrl.startsWith("http://") &&
      !trimmedUrl.startsWith("https://")
    ) {
      throw new Error("Format foto tidak valid. Gunakan file gambar atau tautan URL yang sah.")
    }

    const existing = await ctx.db
      .query("storeSettings")
      .withIndex("by_key", (q) => q.eq("key", "hero_banner"))
      .first()

    const now = Date.now()
    if (existing) {
      await ctx.db.patch(existing._id, {
        value: trimmedUrl,
        updatedAt: now,
        updatedBy: admin.email,
      })
    } else {
      await ctx.db.insert("storeSettings", {
        key: "hero_banner",
        value: trimmedUrl,
        updatedAt: now,
        updatedBy: admin.email,
      })
    }

    return trimmedUrl
  },
})

/**
 * Mengembalikan foto hero banner beranda ke gambar default toko (Khusus Admin).
 */
export const resetHeroBanner = mutation({
  args: {},
  returns: v.boolean(),
  handler: async (ctx) => {
    await requireAdmin(ctx)

    const existing = await ctx.db
      .query("storeSettings")
      .withIndex("by_key", (q) => q.eq("key", "hero_banner"))
      .first()

    if (existing) {
      await ctx.db.delete(existing._id)
      return true
    }

    return false
  },
})
