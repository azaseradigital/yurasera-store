# Layar: Beranda dan Katalog Buah — Yura Sera

Spesifikasi antarmuka layar utama toko buah online Yura Sera untuk penjelajahan produk buah segar.

## Metadata Layar

- **ID Layar**: `SCR-KAT-01`
- **Kebutuhan Terkait**: `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `KAT-AC-001`, `KAT-AC-002`, `KAT-AC-003`, `BAN-FR-003`
- **Rute URL**: `/`

## Struktur Antarmuka

1. **Header Toko & Topbar**:
   - **Identitas Merek**: Logo resmi `logo_yurabuah.png` berpadu dengan nama toko "YURA SERA" (huruf kapital tebal, warna `#075b38`) dan slogan "Buah Segar, Hidup Lebih Sehat" (warna `#52695a`).
   - **Pencarian Adaptif**: Input oval bergaris `#dfe7df` dengan placeholder "Cari buah favorit Anda..." dan tombol "Cari" hijau (`#075b38`). Pada layar ponsel (< 620px), kolom pencarian berpindah otomatis ke baris penuh di bawah logo.
   - **Aksi Pengguna**: Tombol Akun (menuju `/account` bagi pengguna login, atau `/login` bagi tamu), tombol Chat WhatsApp Toko (mengarahkan langsung ke `https://wa.me/6281373472368`), dan tombol Keranjang dengan badge angka kuantitas warna kuning keemasan (`#ffc928`) yang memicu drawer keranjang belanja.

2. **Navigasi Sub-Kategori**:
   - Baris menu sub-header horizontal: Tombol "☰ Semua Kategori" hijau serta tautan navigasi cepat ("Beranda", "Buah Lokal", "Buah Impor", "Buah Potong", "Paket Buah", "Tentang Kami", "Kontak").
   - Pada layar ponsel, daftar tautan dapat digulir horizontal (*overflow-x: auto, white-space: nowrap*) dengan sentuhan mulus.

3. **Hero Banner Interaktif**:
   - Latar belakang gradasi alami: `linear-gradient(100deg, #f0f7e8 0%, #fffdf5 55%, #e5f2d8 100%)`.
   - Eyebrow: "🌿 Pilihan segar setiap hari" (warna hijau `#12804a`, huruf tebal kapital).
   - Judul Headline: "Buah Segar, Pilihan Terbaik untuk Keluarga" (ukuran 34px-56px clamp, leading 1.08).
   - Subjudul: "Nikmati aneka buah lokal dan impor yang dipilih dengan cermat, untuk menemani kebutuhan buah segar keluarga Anda." (warna `#476252`, max-width 460px).
   - Tombol Aksi Utama: "Belanja Sekarang →" dengan latar kuning keemasan (`#ffc928`), teks `#143e28` ekstra tebal, sudut 28px, dan bayangan lembut.
   - Area Visual: Foto komposit buah segar alami yang dimuat secara dinamis dari pengaturan banner toko di Convex (dengan fallback ke gambar standar), dipadukan dengan badge lingkaran artisanal berputar halus bertuliskan "Segar Alami Berkualitas".

4. **Bagian Kategori Buah Visual (`#kategori`)**:
   - Judul bagian: "🌿 Kategori Buah" dan tautan aksi "Lihat semua →".
   - 4 kartu kategori visual: "Buah Lokal", "Buah Impor", "Buah Potong", dan "Paket Buah" dengan kartu berlatar `#f3f7ee`, sudut 18px, gambar representatif, dan efek elevasi saat disentuh/di-hover.

5. **Katalog Produk Unggulan (`#produk`)**:
   - Judul bagian: "⭐ Produk Unggulan" dengan tautan pembersihan filter "Lihat semua produk →".
   - Grid produk responsif: 2 kolom di layar ponsel (< 620px), 3 kolom di tablet (< 900px), dan 5 kolom di desktop layar lebar.
   - Kartu produk: Sudut melengkung 17px, badge pill "Segar"/"Pilihan", foto produk buah, nama buah, satuan berat, label harga Rupiah tegas `#075b38`, dan tombol aksi "+ Tambah ke Keranjang" yang terintegrasi langsung dengan state keranjang belanja.

6. **Banner Promo Kembar (`#promo`)**:
   - Dua kartu promosi berdampingan (1 kolom di mobile):
     - Promo 1: "Promo Spesial" berlatar gradasi kuning lembut dengan tombol aksi "Lihat Promo →".
     - Promo 2: "Pengiriman Praktis" berlatar gradasi hijau segar dengan tombol aksi "Info Pengiriman →".

7. **Pilar Keunggulan Layanan (`#tentang`)**:
   - 4 pilar layanan berlatar `#f4f8f0`:
     - 🍃 Pilihan Buah Segar (Dipilih dengan cermat).
     - ✓ Kualitas Diperhatikan (Informasi produk jelas).
     - 🚚 Pengiriman Praktis (Sesuai area layanan).
     - ☎ Layanan Pelanggan (Siap membantu Anda).

8. **Footer Resmi Toko (`#kontak`)**:
   - Latar belakang hijau tua hutan (`#06472e`) dengan teks putih/krem kontras tinggi.
   - 4 kolom: Identitas Toko & Misi, Navigasi Informasi, Kontak Langsung (WhatsApp resmi: `+62 813-7347-2368` / `0813-7347-2368`, Email: `cs@yurasera.id`, Layanan setiap hari), dan Tautan Media Sosial.
   - Baris hak cipta: "© 2026 YURA SERA. Semua hak dilindungi."

9. **Tombol Mengambang WhatsApp**:
   - Tombol melayang di pojok kanan bawah dengan label "Tanya via WhatsApp" / "WhatsApp", terhubung langsung ke `https://wa.me/6281373472368` dengan format pesan otomatis ramah pelanggan.
