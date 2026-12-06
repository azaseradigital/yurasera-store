import { v } from "convex/values"
import { mutation } from "../../_generated/server"
import { components } from "../../_generated/api"
import {
  getOwnerEmails,
  isValidIndonesianPhoneNumber,
  normalizeIndonesianPhoneNumber,
  requireAdmin,
} from "../private/helpers"
import {
  canRevokeAdminAccess,
  isValidEmail,
  normalizeEmail,
} from "../private/admin_roles"

/**
 * Memperbarui atau menambahkan nomor WhatsApp pengguna yang sedang login.
 * Menjamin validasi format nomor telepon Indonesia (prefix 08 / 628, 10-15 digit).
 */
export const updateCurrentUserWhatsapp = mutation({
  args: {
    nomorWhatsapp: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) {
      throw new Error("Akses ditolak: Diperlukan sesi pengguna untuk memperbarui profil")
    }

    const email = (identity.email ?? "").trim().toLowerCase()
    if (!email) {
      throw new Error("Pengguna tidak memiliki alamat email yang valid")
    }

    const rawNumber = args.nomorWhatsapp.trim()
    if (!isValidIndonesianPhoneNumber(rawNumber)) {
      throw new Error(
        "Format nomor WhatsApp tidak valid. Gunakan nomor Indonesia diawali 08 atau 628 (10-15 digit angka)."
      )
    }

    const normalized = normalizeIndonesianPhoneNumber(rawNumber)
    const now = Date.now()

    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first()

    if (existingProfile) {
      await ctx.db.patch(existingProfile._id, {
        nomorWhatsapp: normalized,
        updatedAt: now,
      })
      return { success: true, nomorWhatsapp: normalized }
    }

    await ctx.db.insert("userProfiles", {
      userId: identity.tokenIdentifier,
      email,
      nomorWhatsapp: normalized,
      updatedAt: now,
    })

    return { success: true, nomorWhatsapp: normalized }
  },
})

/**
 * Memberikan akses admin kepada pengguna yang sudah pernah login (Admin).
 * Pemilik dari ADMIN_EMAILS tidak perlu dan tidak disimpan di tabel admins.
 */
export const grantAdminAccess = mutation({
  args: {
    email: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const actor = await requireAdmin(ctx)
    const email = normalizeEmail(args.email)

    if (!isValidEmail(email)) {
      throw new Error("Alamat email tidak valid")
    }

    if (getOwnerEmails().includes(email)) {
      return null
    }

    const existing = await ctx.db
      .query("admins")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first()

    if (existing) {
      return null
    }

    const registeredUsers = await ctx.runQuery(
      components.betterAuth.adapter.findMany,
      {
        model: "user",
        paginationOpts: { numItems: 1, cursor: null },
        where: [{ field: "email", operator: "eq", value: email }],
      },
    )

    if (registeredUsers.page.length === 0) {
      throw new Error(
        "Pengguna belum pernah masuk. Minta pengguna login dengan akun Google-nya terlebih dahulu.",
      )
    }

    await ctx.db.insert("admins", {
      email,
      addedBy: normalizeEmail(actor.email),
      addedAt: Date.now(),
    })

    return null
  },
})

/**
 * Mencabut akses admin tambahan (Admin).
 * Pemilik toko dan akun sendiri tidak dapat dicabut.
 */
export const revokeAdminAccess = mutation({
  args: {
    email: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const actor = await requireAdmin(ctx)
    const email = normalizeEmail(args.email)

    const guard = canRevokeAdminAccess({
      actorEmail: actor.email,
      targetEmail: email,
      ownerEmails: getOwnerEmails(),
    })

    if (!guard.allowed) {
      throw new Error(guard.reason)
    }

    const existing = await ctx.db
      .query("admins")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first()

    if (!existing) {
      throw new Error("Email tersebut tidak terdaftar sebagai admin tambahan")
    }

    await ctx.db.delete(existing._id)
    return null
  },
})
