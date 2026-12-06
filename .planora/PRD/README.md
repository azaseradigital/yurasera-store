# Dokumen PRD — Yura Sera

Direktori ini berisi seluruh spesifikasi kebutuhan produk (Product Requirements Document) untuk platform toko buah online **Yura Sera**.

## Daftar Dokumen PRD

- [PRD Utama](PRD.md) — Ringkasan visi, masalah, tujuan, target pengguna, ruang lingkup, risiko, dan batasan produk.
- [Asumsi dan Pertanyaan](asumsi-dan-pertanyaan.md) — Catatan fakta bisnis, keputusan, asumsi operasional, dan pertanyaan terbuka.
- [Metrik Keberhasilan](metrik-keberhasilan.md) — Indikator kinerja utama untuk mengukur keberhasilan produk dan operasional.
- [Model Data Konseptual](model-data.md) — Struktur entitas bisnis produk, pesanan, dan aturan integritas data.
- [Kebutuhan Non-Fungsional](non-functional-requirements.md) — Standar performa, keamanan, kompatibilitas, dan aksesibilitas.
- [Roadmap Produk](roadmap.md) — Peta jalan pengembangan berbasis capaian fungsional bertahap.

## Spesifikasi Fitur Semantik

Seluruh spesifikasi fitur detail disimpan dalam subdirektori [fitur/](fitur/):
- [Katalog dan Pencarian Produk](fitur/katalog-dan-pencarian-produk.md) — Kebutuhan katalog, pencarian teks, kategori, dan detail stok buah (`KAT`).
- [Keranjang dan Checkout](fitur/keranjang-dan-checkout.md) — Pengelolaan keranjang, formulir checkout tanpa akun, dan pilihan pembayaran (`ORD`).
- [Pelacakan Pesanan dan WhatsApp](fitur/pelacakan-pesanan-dan-whatsapp.md) — Halaman pelacakan status pesanan publik dan integrasi pesan WhatsApp (`TRK`).
- [Manajemen Produk Admin](fitur/manajemen-produk-admin.md) — Dashboard pengelolaan katalog, stok, dan satuan jual multi-tipe (`PROD`).
- [Manajemen Pesanan Admin](fitur/manajemen-pesanan-admin.md) — Pemrosesan pesanan, verifikasi pembayaran, kontak pembeli, dan laporan omzet (`MGT`).
- [Profil Pengguna dan Kontak WhatsApp](fitur/profil-pengguna.md) — Pengelolaan data identitas pengguna dan kolom nomor WhatsApp untuk pengguna dan admin (`USR`).
- [Autentikasi dan Halaman Masuk](fitur/autentikasi-dan-masuk.md) — Antarmuka masuk, pendaftaran, Google OAuth, visibilitas kata sandi, dan identitas visual merek (`AUTH`).
