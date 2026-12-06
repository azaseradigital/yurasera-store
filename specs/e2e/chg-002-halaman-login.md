# Spesifikasi Validasi E2E: Redesain Halaman Login dan Pendaftaran (CHG-002)

## 1. Metadata Target

- **ID Tugas**: `CHG-002`
- **Fitur Sumber**: `PRD/fitur/autentikasi-dan-masuk.md`
- **Kebutuhan Terkait**: `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-FR-005`, `AUTH-AC-001`, `AUTH-AC-002`, `AUTH-AC-003`, `AUTH-AC-004`
- **Layar Antarmuka**: `SCR-AUTH-01` (`/login`) dan `SCR-AUTH-02` (`/signup`)
- **Rekomendasi E2E**: `Required` (alur autentikasi akun merupakan alur pengguna krusial)
- **Status Validasi**: `Pending` (Handoff untuk `/e2e-tester`)

---

## 2. Lingkungan dan Prasyarat

- **Aplikasi Berjalan**: Next.js pada port lokal (misal: `http://localhost:3000` atau `http://localhost:3001`).
- **Backend Convex**: Menjalankan Convex development (`npx convex dev` atau sandbox aktif).
- **Environment Flags**:
  - `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true`
  - `NEXT_PUBLIC_EMAIL_PASSWORD_AUTH_ENABLED=true`
- **Perangkat / Viewport**:
  - Mobile: 390 x 844 (iPhone 14 / modern Android)
  - Desktop: 1280 x 800

---

## 3. Skenario Pengujian Browser E2E

### Skenario 1: Verifikasi Visual & Lokalisasi Halaman Masuk (/login)
1. Buka browser dan arahkan ke `http://localhost:3001/login`.
2. Pastikan halaman menampilkan:
   - Header identitas merek Yura Sera dengan badge ikon buah segar hijau daun.
   - Judul "Masuk ke Yura Sera" dan subjudul belanja buah segar.
   - Tombol "Lanjutkan dengan Google" dengan logo resmi Google berwarna.
   - Pembatas "ATAU GUNAKAN EMAIL".
   - Kolom isian Email (ikon Mail) dan Kata Sandi (ikon Lock).
   - Tombol submit "Masuk dengan Email" berwarna hijau daun segar.
   - Tautan navigasi "← Kembali ke Katalog Toko" dan tautan "Belum memiliki akun? Buat akun sekarang".
3. **Hasil yang Diharapkan**:
   - Seluruh teks tersaji dalam bahasa Indonesia yang bersih dan komunikatif.
   - Tidak ada kode spesifikasi teknis (`SCR-*`, `AUTH-FR-*`, `TASK-*`) yang bocor di UI.

### Skenario 2: Navigasi Bolak-Balik antara Katalog dan Pendaftaran
1. Dari `/login`, klik tautan "← Kembali ke Katalog Toko".
2. Pastikan browser diarahkan ke beranda katalog (`/`).
3. Dari `/`, klik tombol Akun / Masuk untuk kembali ke `/login`.
4. Dari `/login`, klik tautan "Buat akun sekarang".
5. Pastikan browser diarahkan ke `/signup` dengan judul "Daftar Akun Baru" dan input "Nama Lengkap".
6. Dari `/signup`, klik tautan "Masuk sekarang" untuk kembali ke `/login`.
7. **Hasil yang Diharapkan**: Navigasi antar-halaman berjalan mulus tanpa kendala tautan rusak (broken link).

### Skenario 3: Interaksi Kontrol Intip Kata Sandi (Password Visibility Toggle)
1. Pada halaman `/login`, ketikkan kata sandi di bidang isian Kata Sandi.
2. Periksa bahwa tipe input awal adalah `password` (karakter tersembunyi/berupa bulatan).
3. Klik tombol ikon mata di ujung kanan input kata sandi.
4. Periksa bahwa tipe input berubah menjadi `text` (karakter kata sandi terlihat).
5. Klik tombol ikon mata sekali lagi.
6. Periksa bahwa tipe input kembali menjadi `password` tanpa menghapus teks yang telah diketik.
7. **Hasil yang Diharapkan**: Kontrol intip kata sandi berfungsi responsif dan nyaman di perangkat mobile maupun desktop.

### Skenario 4: Validasi Formulir dan Penanganan Kesalahan Kredensial
1. Kosongkan input dan klik tombol "Masuk dengan Email".
2. Pastikan muncul pesan peringatan validasi: "Masukkan alamat email Anda.".
3. Masukkan email dengan format tidak valid (misal `bukanemail`) dan kata sandi kurang dari 8 karakter (`123`).
4. Klik tombol submit.
5. Pastikan muncul pesan kesalahan validasi format email atau panjang kata sandi minimal 8 karakter.
6. Masukkan email yang valid namun kata sandi yang salah (misal `user@yurasera.id` dan `passwordSalah123`).
7. Klik tombol "Masuk dengan Email".
8. Perhatikan status pemrosesan spinner "Memproses masuk…".
9. Pastikan kotak pesan peringatan muncul dengan teks bahasa Indonesia: "Email atau kata sandi tidak cocok. Silakan periksa kembali dan coba lagi.".
10. **Hasil yang Diharapkan**: Seluruh pesan kesalahan tersaji secara ramah, informatif, dan tidak merusak layout form.

---

## 4. Bagian Bukti (Evidence Section)

*(Akan diisi oleh `/e2e-tester` setelah eksekusi browser selesai)*

- Status Eksekusi: Pending
- Bukti Screenshot: -
- Catatan Pengujian: -
