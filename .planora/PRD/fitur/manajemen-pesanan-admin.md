# Fitur: Manajemen Pesanan dan Laporan Penjualan Admin

Dokumen spesifikasi untuk penerimaan pesanan baru, pembaruan status pembayaran dan pengiriman, pengelolaan kontak pelanggan, serta laporan performa penjualan toko Yura Sera.

## Tujuan

Memberikan visibilitas operasional penuh kepada pemilik toko terhadap pesanan masuk, mempermudah alur pemenuhan pesanan (order fulfillment), memverifikasi pembayaran pelanggan secara akurat, serta menyajikan data ringkasan omzet berkala.

## User stories

- Sebagai admin, saya ingin melihat daftar seluruh pesanan masuk dengan indikator pesanan terbaru yang perlu segera dikonfirmasi.
- Sebagai admin, saya ingin memperbarui status pembayaran dari 'Belum Dikonfirmasi' menjadi 'Lunas' setelah menerima bukti transfer atau saat kurir menerima uang COD.
- Sebagai admin, saya ingin mengubah status pesanan (Menunggu Konfirmasi -> Diproses -> Dikirim -> Selesai) agar pelanggan mendapatkan informasi terkini saat melacak pesanan.
- Sebagai admin, saya ingin melihat rincian alamat pengiriman dan tombol cepat WhatsApp ke nomor pembeli untuk konfirmasi ongkos kirim.
- Sebagai pemilik toko, saya ingin melihat ringkasan omzet harian, mingguan, dan bulanan serta total buah yang terjual untuk evaluasi performa bisnis.

## Kebutuhan fungsional

- `MGT-FR-001` — Sistem harus menyediakan dashboard operasional yang menampilkan daftar pesanan terurut dari yang terbaru, disertai filter status pesanan dan status pembayaran.
- `MGT-FR-002` — Sistem harus memungkinkan admin memperbarui status pembayaran (Belum Dikonfirmasi, Lunas, Dibatalkan) dan status tahapan pesanan (Menunggu Konfirmasi, Diproses, Dikirim, Selesai).
- `MGT-FR-003` — Sistem harus menyediakan aksi cepat hubungi pelanggan via tautan WhatsApp langsung dari baris pesanan admin.
- `MGT-FR-004` — Sistem harus mengagregasi data transaksi yang berstatus 'Lunas' atau 'Selesai' menjadi ringkasan analitik penjualan periode harian, mingguan, dan bulanan.

## Kriteria penerimaan

- `MGT-AC-001` — Daftar pesanan di dashboard admin secara otomatis menampilkan kartu ringkasan jumlah pesanan yang membutuhkan tindakan mendesak (status Menunggu Konfirmasi).
- `MGT-AC-002` — Pembaruan status pembayaran atau tahapan pengiriman memerlukan konfirmasi aksi dari admin dan tercatat waktu pembaruannya.
- `MGT-AC-003` — Menekan tombol WhatsApp pelanggan membuka obrolan langsung yang otomatis mencantumkan nomor pesanan pelanggan yang bersangkutan.
- `MGT-AC-004` — Kartu statistik omzet dan volume penjualan di dashboard menghitung total pendapatan secara akurat hanya dari transaksi yang telah diverifikasi pembayarannya.

## Edge cases

1. **Pembatalan Pesanan oleh Admin**: Apabila pesanan dibatalkan, sistem secara otomatis mengembalikan jumlah kuantitas buah yang sebelumnya telah direservasi ke inventaris stok aktif.
2. **Perubahan Alamat Pengiriman**: Admin memiliki wewenang untuk menambahkan catatan pembaruan alamat jika pelanggan mengajukan revisi melalui koordinasi WhatsApp.
3. **Filter Rentang Tanggal Kosong**: Jika filter tanggal tidak menemukan transaksi, tabel menampilkan status kosong dengan petunjuk untuk mengubah rentang pencarian tanggal.
