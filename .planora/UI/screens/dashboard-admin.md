# Layar: Dashboard dan Manajemen Admin — Yura Sera

Spesifikasi antarmuka terpusat bagi pemilik toko buah Yura Sera untuk mengelola inventaris produk, pesanan pelanggan, dan laporan omzet.

## Metadata Layar

- **ID Layar**: `SCR-ADM-01`, `SCR-ADM-02`
- **Kebutuhan Terkait**: `PROD-FR-001`, `PROD-FR-002`, `PROD-FR-003`, `PROD-FR-004`, `MGT-FR-001`, `MGT-FR-002`, `MGT-FR-003`, `MGT-FR-004`, `USR-FR-003`, `BAN-FR-001`, `BAN-FR-002`, `BAN-FR-003`
- **Rute URL**: `/admin` dan sub-rute terkait (`/admin/produk`, `/admin/pesanan`, `/admin/laporan`, `/admin/banner`)

## Struktur Antarmuka

1. **Header dan Navigasi Admin**:
   - Profil Admin (termasuk nomor WhatsApp admin) dan tombol "Keluar".
   - Tab Navigasi: `Ringkasan`, `Kelola Produk`, `Pesanan Masuk`, `Laporan Penjualan`, `Banner Beranda`.
2. **Kartu Statistik Ringkasan (Overview Cards)**:
   - Total Omzet Penjualan (Harian & Bulanan).
   - Pesanan Baru Perlu Konfirmasi (dengan lencana peringatan warna oranye).
   - Total Produk Aktif dan Indikator Stok Menipis.
3. **Bagian Manajemen Produk**:
   - Tombol "Tambah Buah Baru".
   - Tabel Daftar Buah: Foto thumbnail, Nama buah, Kategori, Harga, Satuan, Sisa Stok, dan Tombol Aksi (Ubah / Nonaktifkan).
4. **Bagian Manajemen Pesanan**:
   - Filter Status: "Semua", "Menunggu Konfirmasi", "Diproses", "Dikirim", "Selesai".
   - Tabel Daftar Pesanan: Nomor Pesanan, Pemesan, WhatsApp (klik langsung obrolan), Alamat Pengiriman, Status Pembayaran, dan Dropdown Pembaruan Status.
5. **Visibilitas Kontak Pengguna**:
   - Tampilan nomor kontak WhatsApp pengguna/pelanggan pada rincian pesanan dan panel profil agar admin dapat segera mengonfirmasi pesanan.
6. **Modal Tambah/Ubah Buah**:
   - Formulir nama buah, kategori, harga, satuan jual (kg, gram, buah, paket), kuantitas stok, dan unggah foto.
7. **Pengelolaan Banner Hero Beranda (`/admin/banner`)**:
   - Pratinjau banner beranda aktif saat ini.
   - Tombol "Pilih Foto Banner" langsung dari file HP atau komputer (JPG, PNG, WebP).
   - Pratinjau langsung sebelum disimpan dan tombol "Simpan Banner Beranda".
   - Tombol "Gunakan Banner Bawaan" untuk memulihkan foto standar beranda.
