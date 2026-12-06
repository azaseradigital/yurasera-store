import assert from "node:assert/strict"
import { describe, it } from "node:test"

import {
  DEFAULT_OWNER_EMAILS,
  canRevokeAdminAccess,
  isValidEmail,
  normalizeEmail,
  parseAdminEmails,
  resolveAdminRole,
} from "../convex/auth/private/admin_roles.ts"

describe("Yura Sera - Logika Peran Admin", () => {
  it("menormalkan email dengan trim dan huruf kecil", () => {
    assert.equal(normalizeEmail("  Azalitrusa@Gmail.COM  "), "azalitrusa@gmail.com")
    assert.equal(normalizeEmail(null), "")
    assert.equal(normalizeEmail(undefined), "")
  })

  it("memakai daftar pemilik bawaan saat ADMIN_EMAILS kosong", () => {
    assert.deepEqual(parseAdminEmails(undefined), [...DEFAULT_OWNER_EMAILS])
    assert.deepEqual(parseAdminEmails("   "), [...DEFAULT_OWNER_EMAILS])
    assert.deepEqual(parseAdminEmails(null), [...DEFAULT_OWNER_EMAILS])
  })

  it("mengurai daftar pemilik kustom, menormalkan, dan membuang duplikat", () => {
    const owners = parseAdminEmails(" Admin@Toko.id , pemilik@toko.id,admin@toko.id ")
    assert.deepEqual(owners, ["admin@toko.id", "pemilik@toko.id"])
  })

  it("memvalidasi format alamat email", () => {
    assert.equal(isValidEmail("pengguna@gmail.com"), true)
    assert.equal(isValidEmail("  Admin@YuraSera.ID "), true)
    assert.equal(isValidEmail("bukan-email"), false)
    assert.equal(isValidEmail("tanpa@domain"), false)
    assert.equal(isValidEmail(""), false)
  })

  it("menetapkan peran pemilik lebih tinggi daripada admin database", () => {
    assert.equal(
      resolveAdminRole({
        email: "azalitrusa@gmail.com",
        ownerEmails: DEFAULT_OWNER_EMAILS,
        databaseAdminEmails: [],
      }),
      "owner",
    )
    assert.equal(
      resolveAdminRole({
        email: "owner@yurasera.id",
        ownerEmails: ["owner@yurasera.id"],
        databaseAdminEmails: ["owner@yurasera.id"],
      }),
      "owner",
    )
  })

  it("menetapkan peran admin untuk email yang diangkat dari panel", () => {
    assert.equal(
      resolveAdminRole({
        email: "Staf@Gmail.com",
        ownerEmails: DEFAULT_OWNER_EMAILS,
        databaseAdminEmails: ["staf@gmail.com"],
      }),
      "admin",
    )
  })

  it("menetapkan peran pelanggan untuk email lain atau kosong", () => {
    assert.equal(
      resolveAdminRole({
        email: "pembeli@gmail.com",
        ownerEmails: DEFAULT_OWNER_EMAILS,
        databaseAdminEmails: ["staf@gmail.com"],
      }),
      "customer",
    )
    assert.equal(
      resolveAdminRole({
        email: "",
        ownerEmails: DEFAULT_OWNER_EMAILS,
        databaseAdminEmails: [],
      }),
      "customer",
    )
  })

  it("menolak pencabutan akses untuk pemilik toko", () => {
    const result = canRevokeAdminAccess({
      actorEmail: "staf@gmail.com",
      targetEmail: "AZALITRUSA@gmail.com",
      ownerEmails: DEFAULT_OWNER_EMAILS,
    })
    assert.equal(result.allowed, false)
    if (!result.allowed) {
      assert.match(result.reason, /pemilik toko/i)
    }
  })

  it("menolak pencabutan akses untuk akun sendiri", () => {
    const result = canRevokeAdminAccess({
      actorEmail: "staf@gmail.com",
      targetEmail: "staf@gmail.com",
      ownerEmails: DEFAULT_OWNER_EMAILS,
    })
    assert.equal(result.allowed, false)
    if (!result.allowed) {
      assert.match(result.reason, /akun anda sendiri/i)
    }
  })

  it("menolak pencabutan akses untuk email tidak valid", () => {
    const result = canRevokeAdminAccess({
      actorEmail: "azalitrusa@gmail.com",
      targetEmail: "bukan-email",
      ownerEmails: DEFAULT_OWNER_EMAILS,
    })
    assert.equal(result.allowed, false)
  })

  it("mengizinkan pencabutan akses admin lain oleh sesama admin", () => {
    const result = canRevokeAdminAccess({
      actorEmail: "azalitrusa@gmail.com",
      targetEmail: "staf@gmail.com",
      ownerEmails: DEFAULT_OWNER_EMAILS,
    })
    assert.equal(result.allowed, true)
  })
})
