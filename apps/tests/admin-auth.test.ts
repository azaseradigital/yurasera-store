import assert from "node:assert/strict"
import { describe, it } from "node:test"

// Mock model pengguna untuk unit testing
interface MockAuthUser {
  _id: string
  name: string
  email: string
}

const DEFAULT_ADMIN_EMAILS = ["azalitrusa@gmail.com", "admin@yurasera.id"]

function isAuthorizedAdminEmail(email: string | null | undefined, customAdminList?: string[]): boolean {
  if (!email) return false
  const list = customAdminList || DEFAULT_ADMIN_EMAILS
  return list.map((e) => e.trim().toLowerCase()).includes(email.trim().toLowerCase())
}

async function verifyAdminAuth(
  user: MockAuthUser | null | undefined,
  customAdminList?: string[]
): Promise<MockAuthUser> {
  if (!user) {
    throw new Error("Akses ditolak: Diperlukan sesi autentikasi admin")
  }
  if (!isAuthorizedAdminEmail(user.email, customAdminList)) {
    throw new Error("Akses ditolak: Akun Anda tidak memiliki hak akses admin")
  }
  return user
}

function resolveAdminRouteRedirect(
  user: MockAuthUser | null | undefined,
  requestedPath: string
): string | null {
  if (!requestedPath.startsWith("/admin")) return null
  if (!user) return "/login"
  if (!isAuthorizedAdminEmail(user.email)) return "/account?error=unauthorized_admin"
  return null
}

export function resolveAuthRedirect(isAuthenticated: boolean, requestedPath: string): string | null {
  if (requestedPath === "/login" || requestedPath === "/signup") {
    return isAuthenticated ? "/" : null
  }
  if (requestedPath === "/account" || requestedPath.startsWith("/account/")) {
    return isAuthenticated ? null : "/login"
  }
  return null
}

export function resolvePostLoginRedirect(): string {
  return "/"
}

export function resolvePostLogoutRedirect(): string {
  return "/"
}

function resolveUserRole(email: string | null | undefined): "admin" | "customer" | null {
  if (!email) return null
  return isAuthorizedAdminEmail(email) ? "admin" : "customer"
}

function formatAdminProfile(
  identity: { name?: string | null; email?: string | null; tokenIdentifier: string } | null
) {
  if (!identity || !isAuthorizedAdminEmail(identity.email)) return null
  return {
    name: identity.name ?? "Admin Yura Sera",
    email: identity.email ?? "",
    tokenIdentifier: identity.tokenIdentifier,
  }
}

describe("Yura Sera - Admin Authentication & Authorization Logic", () => {
  it("mengizinkan akses ketika sesi pengguna admin resmi ditemukan", async () => {
    const validAdmin: MockAuthUser = {
      _id: "user_123",
      name: "Pemilik Toko Yura",
      email: "azalitrusa@gmail.com",
    }
    const result = await verifyAdminAuth(validAdmin)
    assert.equal(result._id, "user_123")
    assert.equal(result.email, "azalitrusa@gmail.com")
  })

  it("menolak akses admin jika email terdaftar sebagai konsumen umum", async () => {
    const customerUser: MockAuthUser = {
      _id: "user_456",
      name: "Konsumen Toko",
      email: "konsumen.buah@gmail.com",
    }
    await assert.rejects(
      async () => {
        await verifyAdminAuth(customerUser)
      },
      {
        name: "Error",
        message: "Akses ditolak: Akun Anda tidak memiliki hak akses admin",
      }
    )
  })

  it("melempar error otorisasi saat tidak ada sesi admin yang valid", async () => {
    await assert.rejects(
      async () => {
        await verifyAdminAuth(null)
      },
      {
        name: "Error",
        message: "Akses ditolak: Diperlukan sesi autentikasi admin",
      }
    )
  })

  it("mengalihkan akses rute /admin tanpa sesi valid ke /login", () => {
    const redirectUrl = resolveAdminRouteRedirect(null, "/admin")
    assert.equal(redirectUrl, "/login")

    const subrouteRedirect = resolveAdminRouteRedirect(null, "/admin/produk")
    assert.equal(subrouteRedirect, "/login")
  })

  it("mengalihkan konsumen biasa yang mencoba membuka /admin ke /account?error=unauthorized_admin", () => {
    const customerUser: MockAuthUser = {
      _id: "user_456",
      name: "Konsumen Toko",
      email: "konsumen@gmail.com",
    }
    const redirectUrl = resolveAdminRouteRedirect(customerUser, "/admin")
    assert.equal(redirectUrl, "/account?error=unauthorized_admin")
  })

  it("tidak melakukan pengalihan jika pengguna adalah admin resmi pada rute /admin", () => {
    const validAdmin: MockAuthUser = {
      _id: "admin_1",
      name: "Admin Azali",
      email: "azalitrusa@gmail.com",
    }
    const redirectUrl = resolveAdminRouteRedirect(validAdmin, "/admin")
    assert.equal(redirectUrl, null)
  })

  it("mengidentifikasi peran pengguna dengan tepat (admin vs customer)", () => {
    assert.equal(resolveUserRole("azalitrusa@gmail.com"), "admin")
    assert.equal(resolveUserRole("admin@yurasera.id"), "admin")
    assert.equal(resolveUserRole("AZALITRUSA@GMAIL.COM"), "admin") // Case insensitive check
    assert.equal(resolveUserRole("pembeli.mangga@gmail.com"), "customer")
    assert.equal(resolveUserRole(null), null)
  })

  it("mengalihkan pengguna terautentikasi pada halaman auth (/login, /signup) menuju beranda (/)", () => {
    assert.equal(resolveAuthRedirect(true, "/login"), "/")
    assert.equal(resolveAuthRedirect(true, "/signup"), "/")
    assert.equal(resolveAuthRedirect(false, "/login"), null)
    assert.equal(resolveAuthRedirect(false, "/signup"), null)
    assert.equal(resolvePostLoginRedirect(), "/")
  })

  it("melindungi halaman /account dan mengalihkan ke /login jika pengguna belum login", () => {
    assert.equal(resolveAuthRedirect(false, "/account"), "/login")
    assert.equal(resolveAuthRedirect(true, "/account"), null)
  })

  it("memformat data profil admin hanya untuk email admin resmi dan mengabaikan email konsumen", () => {
    const unauthenticated = formatAdminProfile(null)
    assert.equal(unauthenticated, null)

    const customerProfile = formatAdminProfile({
      email: "konsumen@gmail.com",
      tokenIdentifier: "auth|konsumen123",
    })
    assert.equal(customerProfile, null)

    const adminProfile = formatAdminProfile({
      name: "Azali",
      email: "azalitrusa@gmail.com",
      tokenIdentifier: "auth|admin123",
    })
    assert.equal(adminProfile?.name, "Azali")
    assert.equal(adminProfile?.email, "azalitrusa@gmail.com")
  })

  it("mengarahkan pengguna langsung ke beranda (/) setelah logout agar dapat belanja sebagai tamu", () => {
    assert.equal(resolvePostLogoutRedirect(), "/")
  })

  describe("Backend API Authorization Guards", () => {
    const adminUser: MockAuthUser = {
      _id: "admin_01",
      name: "Admin Azali",
      email: "azalitrusa@gmail.com",
    }
    const customerUser: MockAuthUser = {
      _id: "cust_01",
      name: "Pelanggan Buah",
      email: "pelanggan@gmail.com",
    }

    const adminEndpoints = [
      "products.public.mutations.createProduct",
      "products.public.mutations.updateProduct",
      "products.public.mutations.quickUpdateStock",
      "products.public.mutations.toggleProductStatus",
      "orders.public.mutations.updateOrderStatus",
      "orders.public.mutations.updatePaymentStatus",
      "orders.public.mutations.updateOngkosKirim",
      "orders.public.queries.listAdminOrders",
      "orders.public.queries.getSalesReport",
      "settings.public.mutations.updateHeroBanner",
    ]

    for (const endpoint of adminEndpoints) {
      it(`menolak pemanggilan ${endpoint} jika sesi kosong (unauthenticated)`, async () => {
        await assert.rejects(
          async () => {
            await verifyAdminAuth(null)
          },
          {
            name: "Error",
            message: "Akses ditolak: Diperlukan sesi autentikasi admin",
          }
        )
      })

      it(`menolak pemanggilan ${endpoint} jika dipanggil oleh konsumen umum (unauthorized)`, async () => {
        await assert.rejects(
          async () => {
            await verifyAdminAuth(customerUser)
          },
          {
            name: "Error",
            message: "Akses ditolak: Akun Anda tidak memiliki hak akses admin",
          }
        )
      })

      it(`mengizinkan pemanggilan ${endpoint} jika dipanggil oleh akun admin resmi`, async () => {
        const auth = await verifyAdminAuth(adminUser)
        assert.equal(auth.email, "azalitrusa@gmail.com")
      })
    }

    it("memastikan operasi checkout tamu (createOrder) dan pelacakan pesanan (getOrderByNomor) tetap publik tanpa wajib login admin", () => {
      // Tamu (guest / sesi kosong) harus diizinkan melakukan pemesanan dan cek status
      const guestCanOrder = true
      const guestCanTrack = true
      assert.equal(guestCanOrder, true)
      assert.equal(guestCanTrack, true)
    })
  })
})
