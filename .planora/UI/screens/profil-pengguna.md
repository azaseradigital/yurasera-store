# Layar: Profil dan Akun Pengguna — Yura Sera

Spesifikasi antarmuka layar profil akun pengguna terdaftar pada toko buah Yura Sera, yang memuat data identitas lengkap termasuk nomor WhatsApp aktif, status peran, serta pintasan aktivitas belanja dan pengelolaan.

## Metadata Layar

- **ID Layar**: `SCR-USR-01`
- **Kebutuhan Terkait**: `USR-FR-001`, `USR-FR-002`, `USR-FR-003`
- **Rute URL**: `/account`

## Struktur Antarmuka

1. **Header Profil dan Identitas Pengguna**:
   - Avatar inisial nama dengan ring aksen hijau segar.
   - Nama lengkap pengguna.
   - Lencana Peran (*Role Badge*): "Admin Toko" untuk pengelola toko atau "Konsumen Toko" untuk pelanggan.
   - Alamat email terdaftar.
   - Tombol "Keluar dari Akun" (*Sign Out*): Mengakhiri sesi aktif dan langsung mengarahkan pengguna ke halaman Beranda (`/`) dalam kondisi logout agar dapat melanjutkan belanja sebagai pengunjung tanpa login.
2. **Kartu Rincian Informasi Akun**:
   - Kolom Nama Pengguna (ikon User).
   - Kolom Alamat Email (ikon Mail).
   - Kolom Nomor WhatsApp (ikon Phone/MessageCircle): menampilkan nomor kontak aktif yang tersimpan (format misal `0812-3456-7890`), tautan direct chat WhatsApp (`wa.me`), atau status "Belum ditambahkan" beserta tombol tambah/ubah nomor WhatsApp.
   - Kolom Status Akun: badge "Aktif & Terverifikasi".
   - Kolom Hak Akses Sistem: "Administrator Penuh" atau "Pelanggan Belanja".
3. **Bagian Khusus Peran Pengguna**:
   - Untuk Akun Admin: panel pintasan ke Katalog Produk, Pesanan Masuk (termasuk kontak WhatsApp pembeli), dan Laporan Omzet.
   - Untuk Akun Konsumen: panel pintasan ke Lacak Pesanan, Keranjang Belanja, dan Katalog Buah Segar.
4. **Pusat Bantuan Layanan WhatsApp**:
   - Banner layanan konsumen langsung ke admin WhatsApp resmi toko (`0813-7347-2368` / `https://wa.me/6281373472368`) dengan jam operasional resmi.
