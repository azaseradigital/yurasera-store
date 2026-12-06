# Spesifikasi Validasi E2E: Tata Letak Bersih Konsumen Tanpa Sidebar SaaS

## Target & Kebutuhan Sumber
- **Tugas**: Pembersihan layout toko dan akun konsumen dari sidebar dummy SaaS
- **Referensi Rencana**: `specs/plans/chore-remove-dummy-saas-sidebar.md`
- **Rekomendasi E2E**: `Recommended`
- **Status E2E**: `Pending`

---

## Lingkungan & Prasyarat
- Aplikasi Next.js berjalan lokal di `http://localhost:3000` (atau port 3001).
- Akun konsumen terdaftar (misal: `turodua@gmail.com`).

---

## Skenario Browser Terurut

### Skenario 1: Halaman Akun Konsumen Setelah Login
1. Masuk (*login*) ke akun konsumen di `/login`.
2. Setelah dialihkan ke `/account`:
   - **Hasil yang Diharapkan**:
     - Tidak ada sidebar menu di sebelah kiri (tidak ada menu "+ New PRD", "Lifecycle", "Analytics", "Projects", "Data Library", dll.).
     - Bagian atas menampilkan `SiteHeader` resmi toko Yura Sera (Logo apel, Katalog Buah, Lacak Pesanan, Keranjang, Toggle Tema, dan tombol "Akun Saya").
     - Bagian utama menampilkan kartu informasi akun pengguna ("Nama Pengguna", "Alamat Email", "Status Akun", "Hak Akses Sistem", "Nomor WhatsApp", dan tombol "Keluar dari Akun") secara penuh, rapi, dan responsif tanpa terpotong atau terdorong oleh sidebar.

### Skenario 2: Halaman Katalog dan Halaman Toko Lainnya
1. Dalam kondisi login, buka halaman Beranda/Katalog (`/`), Keranjang (`/keranjang`), atau Detail Produk.
2. **Hasil yang Diharapkan**:
   - Seluruh halaman tampil bersih sebagai etalase toko buah segar tanpa ada sidebar teknis di sisi samping.

---

## Bukti Validasi (Evidence)
*(Diisi setelah eksekusi pengujian browser)*
