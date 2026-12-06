# Komponen: Kartu Produk Buah — Yura Sera

Spesifikasi anatomi, varian, dan status interaksi komponen kartu produk buah segar pada platform Yura Sera.

## 1. Anatomi Komponen

1. **Area Gambar Buah (Aspect Ratio 1:1 / Background #F8FAF5)**:
   - Wadah gambar berlatar halus `#f8faf5`, tinggi 165px di desktop dan 135px di mobile ponsel, dengan sudut membulat atas.
   - Badge Pill Kualitas di pojok kanan atas (misal: "Segar" atau "Pilihan", warna hijau `#12804a`, teks putih tebal 11px, radius 20px).
2. **Badan Informasi Kartu (Padding 10px-13px)**:
   - Nama Buah (teks tebal 14px, maksimal 2 baris).
   - Keterangan Satuan/Berat (teks abu `#6c7d72`, 12px, contoh: "1 kg", "500 gram").
   - Harga Satuan (teks hijau tua `#075b38` ekstra tebal 900, 16px, contoh: "Rp 32.000").
3. **Area Aksi Interaktif**:
   - Tombol "+ Tambah ke Keranjang" berwarna hijau `#075b38`, sudut lengkung 9px, teks putih tebal 12px, dengan animasi sentuh responsif dan penambahan kuantitas ke keranjang belanja toko.

## 2. Varian dan Status

- **Status Tersedia (Default)**: Kartu aktif, foto tajam, tombol tambah berwarna hijau solid.
- **Status Stok Menipis**: Badge oranye menyala "Sisa Sedikit", tombol aksi tetap dapat ditekan.
- **Status Stok Habis**: Gambar buah diberi lapisan abu-abu transparan (*grayscale overlay* 50%), badge abu-abu "Stok Habis", dan tombol aksi dinonaktifkan (*disabled*) dengan label "Habis".
- **Status Hover/Fokus**: Pada desktop, elevasi bayangan meningkat (`shadow-md`) dan foto buah melakukan transisi perbesaran halus (*scale 1.03*).

## 3. Salinan Antarmuka Bersih (UI Copy Hygiene)

Seluruh teks pada kartu produk murni informasi konsumen (contoh: "Apel Malang Segar", "Rp 28.000 / kg", "Tambah ke Keranjang"). Tidak ada kode pelacakan teknis yang disematkan pada label kartu.
