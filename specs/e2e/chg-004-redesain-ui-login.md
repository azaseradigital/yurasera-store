# Spesifikasi Validasi E2E: Redesain UI Halaman Login Yura Sera (CHG-004)

## Target & Kebutuhan Sumber
- **Task ID**: `CHG-004`
- **Kebutuhan PRD Terkait**: `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-AC-001`, `AUTH-AC-002`, `AUTH-AC-003`
- **Panduan Desain**: `UI/screens/halaman-login.md` (`SCR-AUTH-01`)
- **Visual Mockup Acuan**: `Redesain Login Yura Sera.html`
- **Klasifikasi E2E**: `Required` (Gerbang masuk autentikasi pengguna dan titik awal checkout belanja akun)
- **Status E2E**: `Pending` (Siap dijalankan via `/e2e-tester`)

---

## Lingkungan & Prasyarat
- Server aplikasi Next.js berjalan lokal pada `http://localhost:3000` (atau port dinamis 3001/3002).
- Perangkat pengujian: Browser desktop (viewport 1280x800) dan browser mobile (viewport 375x667 atau 390x844).
- Database Convex dan variabel lingkungan autentikasi aktif.

---

## Skenario Browser Terurut

### Skenario 1: Tampilan Layout Split-Tone dan Elemen Visual Mockup
1. Buka browser dan arahkan ke `http://localhost:3000/login`.
2. **Hasil yang Diharapkan**:
   - Kontainer terpusat berlebar maksimal 440px dengan bayangan lembut.
   - Header hero atas berwarna hijau tua (`#17603B`) menampilkan:
     - Tautan navigasi "Katalog toko" warna putih dengan ikon panah kiri mengarah ke `/`.
     - Dua lingkaran aksen buah segar: lingkaran oranye sitrus (`#F2A33A`) dan lingkaran limau (`#C5E063`).
     - Eyebrow merek "Yura Sera" berwarna limau segar (`#C5E063`).
     - Judul headline tebal "Masuk dan lanjut belanja" berwarna putih.
     - Subjudul "Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun."
   - Lembar kartu bawah (*sheet*) berwarna putih krem (`#FFFDF8`) dengan sudut melengkung atas 28px (`rounded-t-[28px]`).

### Skenario 2: Formulir Masuk dan Interaksi Intip Kata Sandi
1. Pada halaman `/login`, periksa bidang isian email:
   - Label bertuliskan "Email", placeholder `nama@email.com`, tinggi input 52px, radius 14px.
2. Periksa bidang isian kata sandi:
   - Label bertuliskan "Kata sandi", placeholder `Kata sandi Anda`, tinggi input 52px.
   - Ketikkan "rahasiasaya123" pada bidang kata sandi (tipe input awal `password`).
   - Klik tombol ikon mata di ujung kanan dalam input kata sandi.
   - **Hasil yang Diharapkan**: Tipe input berubah menjadi `text` dan karakter kata sandi terlihat jelas.
   - Klik kembali tombol ikon mata: tipe input kembali menjadi `password`.

### Skenario 3: Tombol Aksi Utama, Pembatas, dan Tombol Google
1. Periksa tombol aksi masuk utama:
   - Tombol berlabel "Masuk", tinggi 54px, berlatar hijau `#17603B`, dengan sudut melengkung 14px dan teks putih tebal.
2. Periksa pembatas antar-metode:
   - Garis tipis `#D5DDD7` di kiri-kanan dengan label tengah "atau".
3. Periksa tombol masuk sosial Google:
   - Tombol berlabel "Masuk dengan Google", tinggi 52px, bergaris batas `#B8C4BB`, berlatar putih dengan logo resmi Google 4 warna.

### Skenario 4: Navigasi Tautan Kembali dan Pendaftaran Akun
1. Klik tautan "Katalog toko" di kiri atas header hero:
   - **Hasil yang Diharapkan**: Browser berpindah ke halaman utama katalog (`/`).
2. Buka kembali `/login`, lalu gulir ke bagian bawah formulir:
   - Periksa teks footer: "Belum punya akun? Daftar gratis".
   - Klik tautan teks tebal "Daftar gratis".
   - **Hasil yang Diharapkan**: Browser berpindah ke halaman pendaftaran akun `/signup`.

---

## Bukti Validasi (Evidence)
*(Bagian ini akan diisi oleh `/e2e-tester` setelah menjalankan skenario browser)*
