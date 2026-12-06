import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

// Satuan jual yang didukung toko Yura Sera
const unitValidator = v.union(
  v.literal("kg"),
  v.literal("gram"),
  v.literal("buah"),
  v.literal("paket"),
)

// Kategori produk buah Yura Sera
const categoryValidator = v.union(
  v.literal("Buah Lokal"),
  v.literal("Buah Impor"),
  v.literal("Paket Buah"),
)

// Status pembayaran pesanan
const paymentStatusValidator = v.union(
  v.literal("BELUM_DIKONFIRMASI"),
  v.literal("LUNAS"),
  v.literal("DIBATALKAN"),
)

// Status tahapan pemrosesan pesanan
const orderStatusValidator = v.union(
  v.literal("MENUNGGU_KONFIRMASI"),
  v.literal("DIPROSES"),
  v.literal("DIKIRIM"),
  v.literal("SELESAI"),
  v.literal("DIBATALKAN"),
)

// Metode pembayaran yang tersedia
const paymentMethodValidator = v.union(
  v.literal("TRANSFER_MANUAL"),
  v.literal("COD"),
)

// Item tunggal dalam pesanan (snapshot harga saat order dibuat)
const orderItemValidator = v.object({
  productId: v.id("products"),
  nama: v.string(),
  harga: v.number(), // harga snapshot saat pemesanan
  satuan: unitValidator,
  kuantitas: v.number(),
  subtotal: v.number(),
})

export default defineSchema({
  /**
   * Tabel produk buah Yura Sera.
   * Stok disimpan sebagai angka desimal untuk mendukung satuan kg/gram.
   * Gambar disimpan sebagai URL langsung (bukan storage ID) pada rilis awal.
   */
  products: defineTable({
    nama: v.string(),
    kategori: categoryValidator,
    deskripsi: v.string(),
    harga: v.number(), // harga per satuan dalam Rupiah
    satuan: unitValidator,
    stok: v.number(), // kuantitas stok yang tersedia
    fotoUrl: v.optional(v.string()), // URL foto buah (opsional)
    isActive: v.boolean(), // false = soft-delete / dinonaktifkan
  })
    .index("by_kategori", ["kategori"])
    .index("by_isActive", ["isActive"])
    .index("by_isActive_and_kategori", ["isActive", "kategori"])
    .searchIndex("search_nama", {
      searchField: "nama",
      filterFields: ["isActive", "kategori"],
    }),

  /**
   * Tabel pesanan pelanggan toko buah Yura Sera.
   * nomorPesanan: format YS-YYYYMMDD-XXXX (unik, dibuat saat order terbuat).
   * items: snapshot detail buah — harga terkunci saat pesanan dibuat.
   * ongkosKirim: dikonfirmasi manual oleh admin via WhatsApp, awalnya null.
   */
  orders: defineTable({
    nomorPesanan: v.string(), // YS-YYYYMMDD-XXXX
    namaPelanggan: v.string(),
    nomorWhatsapp: v.string(),
    alamatPengiriman: v.string(),
    catatanPesanan: v.optional(v.string()),
    items: v.array(orderItemValidator),
    subtotal: v.number(),
    ongkosKirim: v.optional(v.number()), // null sampai dikonfirmasi admin
    totalPembayaran: v.number(), // = subtotal + (ongkosKirim ?? 0)
    metodePembayaran: paymentMethodValidator,
    statusPembayaran: paymentStatusValidator,
    statusPesanan: orderStatusValidator,
    waktuPesanan: v.number(), // Unix timestamp ms
  })
    .index("by_nomorPesanan", ["nomorPesanan"])
    .index("by_statusPesanan", ["statusPesanan"])
    .index("by_statusPembayaran", ["statusPembayaran"])
    .index("by_waktuPesanan", ["waktuPesanan"])
    .index("by_nomorWhatsapp", ["nomorWhatsapp"]),

  /**
   * Tabel profil pengguna terdaftar toko buah Yura Sera.
   * Menyimpan kontak nomor WhatsApp aktif dan metadata profil akun.
   */
  userProfiles: defineTable({
    userId: v.string(), // identifier akun (tokenIdentifier / user ID)
    email: v.string(),
    nomorWhatsapp: v.optional(v.string()),
    updatedAt: v.number(), // Unix timestamp ms
  })
    .index("by_userId", ["userId"])
    .index("by_email", ["email"]),

  /**
   * Tabel admin tambahan yang diangkat dari panel pengelola.
   * Email pemilik toko dari ADMIN_EMAILS tetap menjadi admin permanen
   * dan tidak disimpan di tabel ini.
   */
  admins: defineTable({
    email: v.string(), // email akun Google, huruf kecil
    addedBy: v.string(), // email admin yang mengangkat
    addedAt: v.number(), // Unix timestamp ms
  }).index("by_email", ["email"]),

  /**
   * Tabel pengaturan dan konfigurasi toko Yura Sera.
   * Menyimpan konfigurasi dinamis seperti foto hero banner beranda.
   */
  storeSettings: defineTable({
    key: v.string(), // contoh: "hero_banner"
    value: v.string(), // data gambar base64 atau URL foto
    updatedAt: v.number(), // Unix timestamp ms
    updatedBy: v.optional(v.string()), // email admin pengubah
  }).index("by_key", ["key"]),
})
