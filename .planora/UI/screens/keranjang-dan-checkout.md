# Layar: Keranjang dan Checkout — Yura Sera

Spesifikasi antarmuka layar keranjang dan formulir checkout tanpa akun (*guest checkout*) untuk toko buah Yura Sera.

## Metadata Layar

- **ID Layar**: `SCR-ORD-01`
- **Kebutuhan Terkait**: `ORD-FR-001`, `ORD-FR-002`, `ORD-FR-003`, `ORD-FR-004`, `ORD-FR-005`
- **Rute URL**: `/checkout`

## Struktur Antarmuka

1. **Ringkasan Pesanan Buah**:
   - Daftar item buah yang dipesan dengan tombol penyesuaian kuantitas.
   - Nilai subtotal belanja produk.
2. **Formulir Data Penerima**:
   - Kolom "Nama Lengkap Penerima" (wajib).
   - Kolom "Nomor WhatsApp" (wajib, validasi nomor telepon aktif).
   - Kolom "Alamat Lengkap Pengiriman" (wajib, area jalan, nomor rumah, RT/RW, kelurahan).
   - Kolom "Catatan Tambahan untuk Penjual" (opsional).
3. **Pilihan Metode Pembayaran**:
   - Pilihan kartu: "Transfer Bank Manual" (menampilkan rekening BCA/Mandiri/BRI toko).
   - Pilihan kartu: "Bayar di Tempat (COD)".
4. **Ringkasan Total Pembayaran**:
   - Subtotal Belanja Buah.
   - Ongkos Kirim: "Dikonfirmasi via WhatsApp sesuai jarak".
   - Total Estimasi Pembayaran.
5. **Tombol Konfirmasi Pesanan**:
   - Tombol hijau lebar penuh: "Selesaikan Pesanan Sekarang".
