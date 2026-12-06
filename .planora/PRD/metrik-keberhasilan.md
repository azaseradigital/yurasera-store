# Metrik Keberhasilan — Yura Sera

Dokumen indikator kinerja utama (Key Performance Indicators) dan metrik operasional untuk mengukur keberhasilan implementasi platform toko buah online Yura Sera.

## Metrik Pengalaman Pengguna dan Konversi

1. **Rasio Penyelesaian Checkout (Checkout Completion Rate)**:
   - *Definisi*: Persentase sesi belanja yang menambahkan item ke keranjang dan berhasil menyelesaikan formulir pemesanan.
   - *Target*: >= 65% dari total pengguna yang telah memasukkan produk ke keranjang belanja.
   - *Alasan*: Alur checkout tanpa kewajiban membuat akun ditujukan untuk meminimalkan friksi pembatalan pembelian.

2. **Waktu Transaksi Pemesanan (Order Flow Duration)**:
   - *Definisi*: Durasi rata-rata yang dibutuhkan pembeli mulai dari memilih buah di katalog hingga mendapatkan nomor pesanan.
   - *Target*: Di bawah 2 menit pada perangkat mobile.

3. **Keberhasilan Koordinasi WhatsApp**:
   - *Definisi*: Persentase pelanggan yang menekan tombol konfirmasi WhatsApp setelah menyelesaikan pesanan.
   - *Target*: >= 80% dari total pesanan masuk.

## Metrik Operasional dan Inventaris

1. **Akurasi Stok (Stock Discrepancy Rate)**:
   - *Definisi*: Jumlah pesanan yang dibatalkan akibat perbedaan stok fisik di toko dengan stok yang tercatat di aplikasi.
   - *Target*: < 2% dari seluruh pesanan bulanan.

2. **Kecepatan Respon Konfirmasi Pesanan**:
   - *Definisi*: Waktu yang dibutuhkan admin untuk mengubah status pesanan dari 'Menunggu Konfirmasi' ke 'Diproses'.
   - *Target*: Rata-rata di bawah 15 menit pada jam operasional toko (08.00 - 18.00).

3. **Integritas Pembayaran**:
   - *Definisi*: 100% pesanan yang bertanda 'Lunas' telah diverifikasi mutasi rekeningnya atau telah dikonfirmasi penerimaan tunainya oleh kurir COD.
