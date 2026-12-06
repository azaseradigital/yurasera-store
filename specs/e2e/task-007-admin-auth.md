# E2E Spec: Autentikasi dan Otorisasi Halaman Admin (TASK-007)

## Ringkasan
Memverifikasi bahwa rute `/admin` terlindungi dari akses tanpa autentikasi (redirect otomatis ke `/login`), dan pengguna terautentikasi dapat mengakses antarmuka panel kendali admin serta keluar (logout).

## Prasyarat
- Aplikasi berjalan di `http://localhost:3000`
- Backend Convex berjalan di `http://127.0.0.1:3210`
- Kredensial akun admin terdaftar (email dan password)

---

## Skenario 1: Proteksi Rute dan Pengalihan Tamu (Unauthenticated)

### Langkah
1. Buka browser dalam kondisi sesi bersih (incognito / tanpa cookie sesi).
2. Arahkan peramban langsung ke `http://localhost:3000/admin`.
3. Verifikasi bahwa sistem langsung mengalihkan rute (redirect) ke `http://localhost:3000/login`.
4. Coba arahkan peramban ke sub-rute `http://localhost:3000/admin/produk`.
5. Verifikasi bahwa sistem kembali mengalihkan rute ke `http://localhost:3000/login`.

### Kriteria Keberhasilan
- [ ] Pengguna anonim/tamu tidak dapat melihat isi halaman `/admin`.
- [ ] Pengalihan terjadi secara instan di level server sebelum konten admin dirender.

---

## Skenario 2: Login Admin dan Pembukaan Dashboard

### Langkah
1. Di halaman `http://localhost:3000/login`, masukkan email dan password admin yang valid.
2. Klik tombol "Sign in with email".
3. Verifikasi sistem mengarahkan pengguna ke `http://localhost:3000/admin`.
4. Verifikasi header menampilkan:
   - Identitas "Yura Sera - Panel Pengelola"
   - Lencana "Admin"
   - Tab navigasi: `Ringkasan`, `Kelola Produk`, `Pesanan Masuk`, `Laporan Penjualan`
   - Tautan "Lihat Toko Publik"
   - Tombol "Keluar"
5. Verifikasi 4 kartu modul utama tampil di layar.

### Kriteria Keberhasilan
- [ ] Dashboard admin terbuka setelah login sukses.
- [ ] Seluruh navigasi admin terlihat jelas dan dapat diklik.

---

## Skenario 3: Keluar (Logout) dari Panel Admin

### Langkah
1. Saat berada di `http://localhost:3000/admin`, klik tombol "Keluar" di header admin.
2. Verifikasi sistem menghapus sesi login dan mengarahkan kembali ke halaman `/login`.
3. Tekan tombol kembali (back) peramban untuk mencoba kembali ke `/admin`.
4. Verifikasi peramban tidak dapat mengakses halaman admin dan tetap dialihkan ke `/login`.

### Kriteria Keberhasilan
- [ ] Sesi login berhasil dihancurkan.
- [ ] Rute admin kembali terkunci.

---

## Klasifikasi E2E
**Direkomendasikan** — Spec siap dieksekusi via `/e2e-tester` saat pengujian menyeluruh fase admin.
