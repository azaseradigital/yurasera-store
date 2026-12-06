# Fitur: Manajemen Produk dan Stok Admin

Dokumen spesifikasi untuk pengelolaan katalog buah, pembaruan stok real-time, pengaturan harga dan satuan, serta upload media gambar oleh admin toko Yura Sera.

## Tujuan

Memungkinkan pemilik toko dan staf admin untuk memperbarui daftar buah yang dijual, menyesuaikan harga sesuai fluktuasi pasar, mengatur satuan jual yang fleksibel, dan memastikan jumlah stok yang ditampilkan kepada pembeli selalu akurat.

## User stories

- Sebagai admin, saya ingin masuk ke area dashboard khusus menggunakan kredensial yang aman agar data toko terlindungi dari akses publik.
- Sebagai admin, saya ingin menambahkan produk buah baru lengkap dengan nama, foto, kategori, harga, satuan pembelian, dan stok awal.
- Sebagai admin, saya ingin mengubah harga dan kuantitas stok produk yang sudah ada secara cepat saat stok baru tiba atau harga kulak berubah.
- Sebagai admin, saya ingin menonaktifkan atau menghapus produk buah yang sudah tidak dipasok lagi agar tidak membingungkan pelanggan.

## Kebutuhan fungsional

- `PROD-FR-001` — Sistem harus menyediakan autentikasi admin yang membatasi hak akses pengelolaan produk hanya untuk pengguna yang memiliki peran (role) Admin.
- `PROD-FR-002` — Sistem harus menyediakan antarmuka tabel dan formulir untuk menambah, memperbarui, dan menghapus (soft-delete) data produk buah.
- `PROD-FR-003` — Sistem harus mendukung pemilihan satuan jual multi-tipe (kilogram/kg, gram, buah/butir, dan paket/hampers) dengan validasi format angka desimal atau bulat yang sesuai.
- `PROD-FR-004` — Sistem harus mendukung pembaruan stok cepat (quick update) langsung dari daftar tabel inventaris tanpa harus membuka modal formulir penuh.

## Kriteria penerimaan

- `PROD-AC-001` — Upaya akses ke rute pengelolaan produk tanpa sesi autentikasi admin yang valid akan langsung dialihkan ke halaman login admin.
- `PROD-AC-002` — Formulir penambahan produk menolak penyimpanan apabila nama buah kosong, harga bernilai nol atau negatif, atau stok awal bernilai negatif.
- `PROD-AC-003` — Perubahan data produk yang berhasil disimpan langsung tercermin pada etalase katalog pelanggan tanpa jeda waktu yang signifikan.
- `PROD-AC-004` — Sistem menampilkan indikator visual peringatan warna oranye untuk produk dengan sisa stok di bawah ambang batas minimal (misal < 5 kg).

## Edge cases

1. **Penghapusan Produk yang Memiliki Riwayat Pesanan**: Produk tidak dihapus secara permanen dari database (hard delete) melainkan ditandai tidak aktif (isArchived/isActive=false) agar data pesanan masa lalu tetap konsisten.
2. **Ukuran Berkas Gambar Terlalu Besar**: Sistem membatasi ukuran unggahan gambar maksimal 2MB dan mendukung format standar JPG, PNG, dan WebP.
3. **Format Angka Harga**: Input harga secara otomatis memformat pemisah ribuan saat admin mengetik angka untuk menghindari kesalahan penulisan digit nol.
