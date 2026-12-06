# Panduan Aksesibilitas (A11y) — Yura Sera

Panduan ini mengatur standar aksesibilitas agar toko buah online Yura Sera dapat digunakan secara nyaman oleh seluruh kalangan masyarakat, termasuk pengguna lansia dan penyandang disabilitas.

## 1. Kontras Warna dan Keterbacaan Teks

- Seluruh teks berukuran normal (di bawah 18px) harus memiliki rasio kontras minimal 4,5:1 terhadap warna latar belakangnya.
- Teks judul berukuran besar (18px bold ke atas) harus memiliki rasio kontras minimal 3:1.
- Teks harga buah berwarna hijau primer (`#15803D`) pada latar belakang putih memiliki rasio kontras 5,2:1 (memenuhi standar WCAG AA).
- Teks oranye peringatan aksen (`#EA580C`) pada latar belakang terang wajib menggunakan bobot semi-bold atau ditempatkan di atas latar belakang kartu yang kontras.

## 2. Navigasi Keyboard dan Status Fokus

- Pengguna harus dapat berpindah antar elemen interaktif (kartu buah, tombol keranjang, formulir checkout) menggunakan tombol `Tab` pada keyboard secara berurutan.
- Setiap elemen yang menerima fokus wajib menampilkan cincin fokus (*focus ring*) yang jelas berwarna hijau primer dengan ketebalan 2px dan offset 2px.
- Pengguna dapat menutup modal detail produk atau drawer keranjang belanja menggunakan tombol `Escape`.

## 3. Kompatibilitas Pembaca Layar (Screen Reader)

- Setiap gambar foto buah wajib menyertakan atribut `alt` deskriptif (contoh: `alt="Alpukat Mentega Segar per kilogram"` alih-alih `alt="buah"` atau `alt="foto"`).
- Tombol yang hanya memuat ikon grafis (misalnya tombol ikon keranjang atau tombol tambah kuantitas `+` dan `-`) wajib memiliki atribut `aria-label` yang jelas (contoh: `aria-label="Tambah jumlah Alpukat Mentega"`).
- Pesan kesalahan pada formulir checkout (seperti "Nomor WhatsApp belum diisi") harus menggunakan peran `aria-live="polite"` agar dibacakan oleh pembaca layar saat validasi gagal.

## 4. Target Sentuh Perangkat Mobile

- Seluruh tombol interaktif, pemilih kuantitas, opsi kategori, dan tautan navigasi wajib memiliki dimensi target sentuh minimal 44x44 piksel.
- Jarak antar tombol aksi yang berdekatan (misal tombol kurangi `-` dan tambah `+` kuantitas) diberikan margin minimal 8 piksel untuk mencegah salah sentuh.
