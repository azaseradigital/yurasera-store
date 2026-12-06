import { v } from "convex/values"
import { mutation } from "./_generated/server"

const SEED_FRUITS = [
  {
    nama: "Mangga Harum Manis",
    kategori: "Buah Lokal" as const,
    deskripsi: "Mangga harum manis matang pohon dengan aroma harum memikat, daging buah tebal lembut, dan rasa manis legit menyegarkan.",
    harga: 32000,
    satuan: "kg" as const,
    stok: 25,
    fotoUrl: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Apel Fuji Super",
    kategori: "Buah Impor" as const,
    deskripsi: "Apel Fuji impor pilihan dengan tekstur sangat renyah, berair melimpah, dan perpaduan rasa manis alami yang menyegarkan.",
    harga: 45000,
    satuan: "kg" as const,
    stok: 30,
    fotoUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Alpukat Mentega Probolinggo",
    kategori: "Buah Lokal" as const,
    deskripsi: "Alpukat mentega super tanpa serat, daging buah pulen gurih kuning keemasan, kaya lemak sehat alami.",
    harga: 38000,
    satuan: "kg" as const,
    stok: 20,
    fotoUrl: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Jeruk Santang Daun",
    kategori: "Buah Impor" as const,
    deskripsi: "Jeruk keprok santang manis legit dengan kulit tipis mudah dikupas dan kesegaran air jeruk tinggi.",
    harga: 35000,
    satuan: "kg" as const,
    stok: 15,
    fotoUrl: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Pisang Cavendish Segar",
    kategori: "Buah Lokal" as const,
    deskripsi: "Pisang cavendish mulus bebas getah dengan rasa manis lembut, kaya nutrisi kalium untuk energi keluarga.",
    harga: 22000,
    satuan: "kg" as const,
    stok: 40,
    fotoUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Paket Buah Sehat Keluarga",
    kategori: "Paket Buah" as const,
    deskripsi: "Kombinasi hemat apel fuji, jeruk santang, pisang cavendish, dan buah naga merah dalam keranjang higienis.",
    harga: 125000,
    satuan: "paket" as const,
    stok: 10,
    fotoUrl: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Buah Naga Merah Banyuwangi",
    kategori: "Buah Lokal" as const,
    deskripsi: "Buah naga merah segar kaya antioksidan dengan rasa manis segar alami, dipetik langsung dari kebun Banyuwangi.",
    harga: 26000,
    satuan: "kg" as const,
    stok: 18,
    fotoUrl: "https://images.unsplash.com/photo-1527325678964-54921661f888?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
  {
    nama: "Anggur Merah Red Globe",
    kategori: "Buah Impor" as const,
    deskripsi: "Anggur merah butiran besar padat dan renyah dengan rasa manis segar istimewa.",
    harga: 65000,
    satuan: "kg" as const,
    stok: 0, // contoh stok habis untuk memverifikasi state habis
    fotoUrl: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&auto=format&fit=crop&q=80",
    isActive: true,
  },
]

export const seedSampleProducts = mutation({
  args: {},
  returns: v.string(),
  handler: async (ctx) => {
    const existing = await ctx.db.query("products").take(1)
    if (existing.length > 0) {
      return "Produk sudah ada di database, seed dilewati."
    }
    for (const fruit of SEED_FRUITS) {
      await ctx.db.insert("products", fruit)
    }
    return `Berhasil menambahkan ${SEED_FRUITS.length} produk buah segar Yura Sera.`
  },
})
