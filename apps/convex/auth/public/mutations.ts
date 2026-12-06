import { v } from "convex/values"
import { mutation } from "../../_generated/server"
import {
  isValidIndonesianPhoneNumber,
  normalizeIndonesianPhoneNumber,
} from "../private/helpers"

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
