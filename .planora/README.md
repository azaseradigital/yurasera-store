# Yura Sera — Paket Perencanaan Produk (Planora)

Paket perencanaan produk lengkap untuk platform **toko buah online Yura Sera**: etalase buah segar, pemesanan tanpa akun, pelacakan pesanan, dan dashboard admin.

## Ringkasan Produk

**Yura Sera** adalah platform e-commerce berbasis web yang mempermudah masyarakat membeli buah segar secara online dan membantu pemilik toko mengelola katalog, inventaris stok, serta seluruh alur pesanan pelanggan dari satu dashboard terpusat.

- **Bahasa Antarmuka**: Bahasa Indonesia
- **Jenis Produk**: Toko buah online (single-merchant, local delivery)
- **Pembayaran Rilis 1.0**: Transfer Bank Manual & COD (konfirmasi manual admin)
- **Ongkos Kirim Rilis 1.0**: Dikonfirmasi via WhatsApp berdasarkan jarak pengiriman

## Inventaris Dokumen

| Direktori | Dokumen Utama | Status |
| :--- | :--- | :--- |
| `PRD/` | [PRD.md](PRD/PRD.md) | ready |
| `UI/` | [design-direction.md](UI/design-direction.md) | ready |
| `EXECUTION/` | [TODO.md](EXECUTION/TODO.md) | ready |

## Tautan Baca Cepat

- [Urutan Fitur & Dependensi](EXECUTION/feature-order.md)
- [Asumsi dan Keputusan Bisnis](PRD/asumsi-dan-pertanyaan.md)
- [Inventaris Layar Antarmuka](UI/screens/screen-inventory.md)
- [Kesiapan Rilis](EXECUTION/release-readiness.md)

## Panduan Pengalaman

- [Panduan UI](UI/README.md)

## Asumsi Kritis

1. Pelanggan di Indonesia umumnya memiliki aplikasi WhatsApp sebagai kanal konfirmasi pemesanan dan pengiriman.
2. Pengiriman buah diprioritaskan untuk area lokal (jangkauan kurir sepeda motor) demi menjaga kualitas kesegaran buah.
3. Admin toko akan aktif memantau pesanan masuk dan merespons konfirmasi WhatsApp dalam waktu kurang dari 15 menit saat jam operasional.

## Validasi Manusia yang Masih Diperlukan

- Konfirmasi nomor rekening bank resmi toko Yura Sera untuk ditampilkan pada layar checkout.
- [Terkonfirmasi] Nomor WhatsApp resmi toko Yura Sera: `0813-7347-2368`.
- Persetujuan foto hero dan gambar produk buah dari pemilik toko sebelum dipublikasi.

> Dokumen ini merupakan draft awal yang membutuhkan ulasan teknis dan bisnis sebelum implementasi dimulai.
