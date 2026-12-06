# Pola Interaksi: Alur Checkout Tanpa Akun (Guest Checkout) — Yura Sera

Spesifikasi pola formulir pemesanan cepat tanpa kewajiban login untuk mempermudah calon pembeli menyelesaikan transaksi buah segar.

## 1. Prinsip Interaksi

- **Satu Halaman Ringkas**: Seluruh kolom yang dibutuhkan (Nama, Kontak, Alamat, Metode Pembayaran) berada dalam satu layar tanpa melompat antar tahapan yang rumit.
- **Validasi Formulir Nyata (Inline Validation)**: Pemeriksaan nomor WhatsApp dan alamat dilakukan secara ramah saat pengguna berpindah kolom (*on blur*) dengan petunjuk yang jelas.
- **Penegasan Keamanan Transaksi**: Menampilkan penjelasan singkat bahwa data hanya digunakan untuk keperluan pengantaran pesanan oleh kurir toko.

## 2. Langkah Alur Pengguna

1. Pengguna menekan tombol "Lanjut ke Pembayaran" dari keranjang belanja.
2. Pengguna mengisi kolom:
   - Nama Lengkap Penerima.
   - Nomor WhatsApp Aktif (otomatis diberi awalan +62 jika belum).
   - Alamat Lengkap Pengiriman (disertai patokan rumah / gedung).
   - Catatan Pesanan (opsional, misal: "Pilih mangga yang sudah matang").
3. Pengguna memilih metode pembayaran:
   - Kartu pilihan "Transfer Bank Manual": Menampilkan nomor rekening bank toko Yura Sera dan instruksi transfer.
   - Kartu pilihan "Bayar di Tempat (COD)": Menampilkan pengingat untuk menyiapkan uang pas saat kurir tiba.
4. Pengguna menekan tombol "Konfirmasi Pesanan".
5. Sistem memproses, mencadangkan stok, dan mengarahkan ke halaman ringkasan sukses berisikan nomor pesanan unik.
