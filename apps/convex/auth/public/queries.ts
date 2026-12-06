import { v } from "convex/values"
import { query } from "../../_generated/server"
import { isAuthorizedAdminEmail, requireAdmin } from "../private/helpers"

/**
 * Mengambil profil dan status peran pengguna saat ini (admin atau customer).
 * Mengembalikan null jika pengguna belum login.
 */
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) {
      return null
    }

    const email = identity.email ?? ""
    const isAdmin = isAuthorizedAdminEmail(email)

    const profile = email
      ? await ctx.db
          .query("userProfiles")
          .withIndex("by_email", (q) => q.eq("email", email.toLowerCase()))
          .first()
      : null

    return {
      name: identity.name ?? (isAdmin ? "Admin Yura Sera" : "Pelanggan Yura Sera"),
      email,
      nomorWhatsapp: profile?.nomorWhatsapp ?? null,
      role: isAdmin ? ("admin" as const) : ("customer" as const),
      isAdmin,
      tokenIdentifier: identity.tokenIdentifier,
    }
  },
})

/**
 * Mengambil status profil pengguna admin yang sedang aktif.
 * Mengembalikan null jika pengguna belum login atau bukan admin resmi.
 */
export const getAdminProfile = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity()
    if (!identity || !isAuthorizedAdminEmail(identity.email)) {
      return null
    }

    return {
      name: identity.name ?? "Admin Yura Sera",
      email: identity.email ?? "",
      tokenIdentifier: identity.tokenIdentifier,
    }
  },
})

/**
 * Mengambil profil pengguna terdaftar berdasarkan email (khusus admin).
 */
export const getUserProfileByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx)
    const normalizedEmail = args.email.trim().toLowerCase()
    return await ctx.db
      .query("userProfiles")
      .withIndex("by_email", (q) => q.eq("email", normalizedEmail))
      .first()
  },
})
