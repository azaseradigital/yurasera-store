# Rencana Implementasi: Redesain Beranda & Katalog Berbasis Visual Mockup Yura Sera (CHG-005)

## 1. Definisi Masalah & Perilaku yang Diharapkan
- **Masalah**: Tampilan halaman depan sebelumnya belum merefleksikan identitas visual toko buah Yura Sera yang segar dan lengkap seperti pada file acuan `yura-sera-homepage.html` dan logo resmi `logo_yurabuah.png`. Pengguna juga mensyaratkan:
  1. Tidak ada label / kategori "Buah Impor" (digantikan dengan kategori segar alami seperti "Buah Segar", "Buah Lokal", "Buah Potong", "Paket Buah").
  2. Pengalihan pasca-login dan pasca-logout tetap berada di halaman utama (`/`), sehingga pengalaman belanja tidak terputus dan tampilan beranda antara kondisi login dan logout tetap sama (katalog, banner, hero). Pengguna dapat mengklik tombol/ikon akun di header untuk membuka halaman profil (`/account`).
  3. Upload foto produk pada admin produk dapat mengambil file langsung dari galeri HP atau penyimpanan komputer tanpa mengharuskan input link URL eksternal.
  4. Desain *mobile-first* dan responsif optimal di berbagai ukuran layar.

## 2. Ruang Lingkup
- **Dalam Lingkup (In-Scope)**:
  - Penempatan file aset logo `logo_yurabuah.png` ke dalam direktori publik `apps/public/images/logo_yurabuah.png` dan `apps/public/logo_yurabuah.png`.
  - Redesain `apps/components/site-header.tsx` dengan logo resmi toko, pencarian responsif, tombol Akun ("Masuk" saat tamu / "Akun Saya" saat tersesi), dan tombol Keranjang belanja.
  - Redesain `apps/app/(main)/page.tsx` dengan struktur:
    - Sub-navigasi kategori horizontal (scrollable di ponsel, tanpa kategori "Buah Impor").
    - Hero banner gradasi hangat (`linear-gradient(100deg, #f0f7e8, #fffdf5, #e5f2d8)`), judul "Buah Segar, Pilihan Terbaik untuk Keluarga", tombol CTA kuning keemasan "Belanja Sekarang →", dan badge circular artisanal.
    - 4 Kartu kategori visual (Buah Segar, Buah Lokal, Buah Potong, Paket Buah).
    - Grid produk unggulan responsif (2 kolom ponsel, 3 kolom tablet, 5 kolom desktop) dengan query Convex real-time.
    - Banner promo kembar (Promo Spesial & Pengiriman Praktis).
    - 4 Pilar keunggulan layanan toko (Pilihan Buah Segar, Kualitas Diperhatikan, Pengiriman Praktis, Layanan Pelanggan).
    - Footer lengkap 4 kolom hijau hutan `#06472e` dengan kontak WhatsApp, info toko, dan hak cipta.
  - Penyesuaian `apps/components/product-card.tsx` agar selaras dengan styling kartu mockup (pill status, harga hijau `#075b38`, tombol "+ Tambah ke Keranjang").
  - Penyelarasan pengalihan pasca-login di `apps/components/auth-form.tsx` dari `/account` menuju `/` (beranda).
  - Penambahan input pemilihan berkas gambar (`<input type="file" accept="image/*">`) pada modal produk di `apps/app/admin/produk/page.tsx` agar admin dapat mengunggah foto langsung dari perangkat (HP/komputer).
  - Pembaruan unit tests dan pengujian regresi.
- **Luar Lingkup (Out-of-Scope)**:
  - Perubahan skema basis data inti Convex.
  - Integrasi payment gateway pihak ketiga.

## 3. File yang Terkait
- `apps/public/images/logo_yurabuah.png`: Aset logo resmi toko.
- `apps/components/site-header.tsx`: Header toko dengan logo baru, form pencarian, dan tombol status akun.
- `apps/app/(main)/page.tsx`: Halaman beranda dan etalase katalog produk.
- `apps/components/product-card.tsx`: Komponen kartu produk buah.
- `apps/components/auth-form.tsx`: Penyelarasan redirect pasca-login ke `/`.
- `apps/app/admin/produk/page.tsx`: Fitur unggah foto buah langsung dari perangkat lokal (HP / komputer).
- `apps/tests/`: Pembaruan dan penambahan pengujian unit.

## 4. Kriteria Penerimaan Terukur
- `KAT-AC-001` — Tampilan beranda menampilkan logo resmi `logo_yurabuah.png`, hero gradasi hangat dengan tombol aksi keemasan, 4 kartu kategori visual (tanpa ada label "Buah Impor"), grid produk 2-5 kolom, promo kembar, pilar keunggulan, dan footer lengkap.
- `KAT-AC-002` — Fitur pencarian kata kunci dan filter kategori interaktif berfungsi instan.
- `KAT-AC-003` — Pengguna setelah login dialihkan ke beranda (`/`); tampilan beranda saat login dan logout sama, dengan tombol "Akun Saya" yang mengarahkan ke `/account`.
- `KAT-AC-004` — Pada panel admin `/admin/produk`, admin dapat mengunggah foto buah langsung dari perangkat HP atau komputer via file picker.
- Zero UI Leaks — Tidak ada teks teknis internal (`SCR-*`, `KAT-FR-*`, dll.) yang muncul di antarmuka.

## 5. E2E Assessment
- Klasifikasi: `Required` (Halaman utama beranda toko dan entry point pengalaman belanja pelanggan).
- Handoff Spec: `specs/e2e/chg-005-redesain-beranda-katalog.md`.
