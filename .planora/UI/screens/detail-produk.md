# Layar: Rincian Detail Produk — Yura Sera

Spesifikasi antarmuka layar rincian produk buah segar pada toko buah Yura Sera.

## Metadata Layar

- **ID Layar**: `SCR-KAT-02`
- **Kebutuhan Terkait**: `KAT-FR-004`, `KAT-AC-004`
- **Rute URL**: `/produk/:id`

## Struktur Antarmuka

1. **Navigasi Kembali**:
   - Tautan tombol "Kembali ke Katalog Buah".
2. **Galeri Foto Buah**:
   - Gambar buah resolusi tinggi dengan sudut membulat elegan.
3. **Panel Informasi Produk**:
   - Tag Kategori Buah (misal: "Buah Segar Lokal").
   - Nama Produk Buah (teks tebal berukuran besar).
   - Harga dan Satuan Pembelian (contoh: "Rp 35.000 / kg").
   - Status Ketersediaan Stok (contoh: "Stok Tersedia (Sisa 12 kg)").
   - Deskripsi Produk: Penjelasan rasa, khasiat kesehatan, dan saran penyimpanan.
4. **Pengatur Jumlah Pembelian**:
   - Tombol minus (`-`), input angka kuantitas, tombol plus (`+`).
   - Kalkulasi subtotal dinamis sesuai jumlah yang dipilih.
5. **Tombol Aksi Utama**:
   - Tombol lebar penuh berwarna hijau: "Tambah ke Keranjang Belanja".
