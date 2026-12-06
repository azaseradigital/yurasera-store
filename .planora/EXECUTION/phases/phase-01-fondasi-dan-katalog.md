# Fase 01: Fondasi Skema dan Katalog Buah — Yura Sera

Fase implementasi backend produk, etalase katalog buah segar, penyaringan kategori, dan fitur pencarian kata kunci.

## Hasil

Pelanggan dapat mengakses situs web Yura Sera, melihat daftar buah segar lengkap dengan foto, nama, satuan harga (kg, gram, buah, paket), mengecek ketersediaan stok, melakukan pencarian teks, dan menyaring buah berdasarkan kategori.

## Dependensi

- Selesainya keputusan arsitektur pada [phase-00-decisions.md](phase-00-decisions.md).

## Referensi requirement dan pengalaman

- Requirement PRD: `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `KAT-FR-004`, `KAT-AC-001`, `KAT-AC-002`, `KAT-AC-003`, `KAT-AC-004`
- Panduan Layar: [UI/screens/beranda-dan-katalog.md](../../UI/screens/beranda-dan-katalog.md), [UI/screens/detail-produk.md](../../UI/screens/detail-produk.md)
- Komponen UI: [UI/components/kartu-produk.md](../../UI/components/kartu-produk.md)

## Workflow eksekusi

- `feature` untuk pembuatan antarmuka katalog dan query backend Convex.
- `ui-design` untuk penataan kartu produk buah, badge satuan harga, dan tata letak grid responsif.

## Pekerjaan

1. Membuat fungsi backend Convex (query) untuk membaca daftar produk aktif dan mengambil detail produk berdasarkan ID.
2. Membangun komponen kartu buah (`kartu-produk`) dengan rasio gambar 1:1, badge stok, satuan harga yang jelas, dan tombol aksi.
3. Mengembangkan bilah pencarian kata kunci instan dan tombol filter kategori buah.
4. Membangun halaman rincian detail buah dengan informasi deskripsi kesegaran dan pengatur jumlah beli.
5. Meredesain antarmuka beranda dan katalog berbasis visual mockup `yura-sera-homepage.html` dan logo resmi `logo_yurabuah.png` (hero gradasi hangat, kartu kategori visual, grid produk 2-5 kolom, banner promo kembar, 4 pilar keunggulan, dan footer lengkap).

## Kriteria keluar

- Seluruh produk buah aktif tampil di katalog dengan visual yang proporsional.
- Pencarian kata kunci dan filter kategori berfungsi dengan respon instan (< 500 ms).
- Produk dengan stok habis menampilkan penanda visual yang tepat dan menonaktifkan tombol pemesanan.
- Halaman beranda responsif penuh di mobile dan desktop sesuai standar visual mockup `yura-sera-homepage.html` dan logo resmi `logo_yurabuah.png`.
