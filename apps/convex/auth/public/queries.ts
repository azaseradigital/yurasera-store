import { v } from "convex/values"
import { query } from "../../_generated/server"
import { components } from "../../_generated/api"
import {
  getOwnerEmails,
  requireAdmin,
  resolveAdminAccess,
} from "../private/helpers"
import { normalizeEmail } from "../private/admin_roles"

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
    const access = await resolveAdminAccess(ctx, email)

    const profile = email
      ? await ctx.db
          .query("userProfiles")
          .withIndex("by_email", (q) => q.eq("email", normalizeEmail(email)))
          .first()
      : null

    return {
      name: identity.name ?? (access.isAdmin ? "Admin Yura Sera" : "Pelanggan Yura Sera"),
      email,
      nomorWhatsapp: profile?.nomorWhatsapp ?? null,
      role: access.isAdmin ? ("admin" as const) : ("customer" as const),
      isAdmin: access.isAdmin,
      isOwner: access.isOwner,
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
    if (!identity) {
      return null
    }

    const access = await resolveAdminAccess(ctx, identity.email)
    if (!access.isAdmin) {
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

type RegisteredAuthUser = {
  _id?: unknown
  name?: unknown
  email?: unknown
  image?: unknown
  createdAt?: unknown
}

const adminDirectoryEntryValidator = v.object({
  userId: v.string(),
  name: v.string(),
  email: v.string(),
  image: v.union(v.string(), v.null()),
  createdAt: v.union(v.number(), v.null()),
  role: v.union(v.literal("owner"), v.literal("admin"), v.literal("customer")),
  isSelf: v.boolean(),
  addedAt: v.union(v.number(), v.null()),
  addedBy: v.union(v.string(), v.null()),
})

/**
 * Daftar pengguna terdaftar beserta status peran adminnya (khusus admin).
 * Menggabungkan akun Google yang pernah login dengan admin tambahan
 * dan email pemilik dari ADMIN_EMAILS.
 */
export const getAdminDirectory = query({
  args: {},
  returns: v.array(adminDirectoryEntryValidator),
  handler: async (ctx) => {
    const actor = await requireAdmin(ctx)
    const actorEmail = normalizeEmail(actor.email)
    const ownerEmails = getOwnerEmails()

    const registeredUsers = (await ctx.runQuery(
      components.betterAuth.adapter.findMany,
      {
        model: "user",
        paginationOpts: { numItems: 200, cursor: null },
        sortBy: { field: "createdAt", direction: "desc" },
      },
    )) as { page: RegisteredAuthUser[] }

    const adminEntries = await ctx.db.query("admins").collect()
    const adminEntryByEmail = new Map(
      adminEntries.map((entry) => [normalizeEmail(entry.email), entry]),
    )

    const rows = registeredUsers.page.map((user) => {
      const email = normalizeEmail(typeof user.email === "string" ? user.email : "")
      const entry = adminEntryByEmail.get(email)
      const role = ownerEmails.includes(email)
        ? ("owner" as const)
        : entry
          ? ("admin" as const)
          : ("customer" as const)

      return {
        userId: String(user._id),
        name:
          typeof user.name === "string" && user.name.trim()
            ? user.name
            : email || "Pengguna",
        email,
        image: typeof user.image === "string" ? user.image : null,
        createdAt: typeof user.createdAt === "number" ? user.createdAt : null,
        role,
        isSelf: email === actorEmail,
        addedAt: entry?.addedAt ?? null,
        addedBy: entry?.addedBy ?? null,
      }
    })

    // Pemilik yang belum pernah login tetap tampil agar terlihat di panel.
    const missingOwners = ownerEmails
      .filter((ownerEmail) => !rows.some((row) => row.email === ownerEmail))
      .map((ownerEmail) => ({
        userId: `owner:${ownerEmail}`,
        name: "Pemilik Toko",
        email: ownerEmail,
        image: null,
        createdAt: null,
        role: "owner" as const,
        isSelf: ownerEmail === actorEmail,
        addedAt: null,
        addedBy: null,
      }))

    const rolePriority = { owner: 0, admin: 1, customer: 2 } as const
    return [...missingOwners, ...rows].sort(
      (a, b) =>
        rolePriority[a.role] - rolePriority[b.role] ||
        (b.createdAt ?? 0) - (a.createdAt ?? 0),
    )
  },
})
