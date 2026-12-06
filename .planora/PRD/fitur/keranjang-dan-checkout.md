# Fitur: Keranjang Belanja dan Checkout

Dokumen spesifikasi untuk pengelolaan item pesanan di keranjang belanja, penyesuaian kuantitas, pengisian formulir pembeli (guest checkout), dan konfirmasi pemesanan toko buah Yura Sera.

## Tujuan

Menyediakan pengalaman berbelanja yang mulus dan cepat, memungkinkan pelanggan mengumpulkan buah yang diinginkan, menyesuaikan jumlah pesanan, mengisi data kontak pengiriman, serta menyelesaikan pesanan tanpa keharusan membuat akun terlebih dahulu.

## User stories

- Sebagai pembeli, saya ingin menambahkan buah dari katalog ke keranjang belanja dengan satu sentuhan agar proses pemilihan belanjaan efisien.
- Sebagai pembeli, saya ingin mengubah jumlah (kuantitas) atau menghapus item di keranjang belanja dengan kalkulasi subtotal yang diperbarui secara langsung.
- Sebagai pembeli yang terburu-buru, saya ingin melakukan checkout langsung hanya dengan mengisi nama, nomor WhatsApp, dan alamat pengiriman tanpa harus mendaftar akun baru.
- Sebagai pembeli, saya ingin memilih metode pembayaran (Transfer Bank Manual atau Cash on Delivery) yang sesuai dengan kenyamanan saya.
- Sebagai pembeli, saya ingin menerima nomor pesanan unik dan rincian belanja setelah menekan tombol konfirmasi pesanan.

## Kebutuhan fungsional

- `ORD-FR-001` — Sistem harus menyimpan item buah yang dipilih pelanggan ke dalam keranjang belanja lokal atau persisten, memuat nama, kuantitas, harga satuan, dan satuan berat/buah.
- `ORD-FR-002` — Sistem harus memungkinkan penambahan, pengurangan kuantitas, dan penghapusan item dalam keranjang dengan pembaruan subtotal secara real-time.
- `ORD-FR-003` — Sistem harus menyediakan formulir checkout cepat tanpa login yang memvalidasi masukan wajib: Nama Lengkap, Nomor WhatsApp aktif (format telepon Indonesia yang valid), Alamat Pengiriman lengkap, dan Catatan Tambahan opsional.
- `ORD-FR-004` — Sistem harus menyediakan pilihan metode pembayaran antara Transfer Bank Manual dan Bayar di Tempat (COD).
- `ORD-FR-005` — Sistem harus menghasilkan nomor pesanan acak terstruktur yang unik (contoh: YS-YYYYMMDD-XXXX) dan menyimpan seluruh rincian transaksi dengan status awal pembayaran 'Belum Dikonfirmasi' serta status pesanan 'Menunggu Konfirmasi'.

## Kriteria penerimaan

- `ORD-AC-001` — Keranjang belanja menampilkan daftar buah lengkap dengan foto thumbnail, nama, harga satuan, pemilih kuantitas (+/-), dan total harga per baris.
- `ORD-AC-002` — Pengguna dicegah melakukan pemesanan apabila keranjang belanja dalam keadaan kosong atau ada produk yang melebihi batas stok tersedia.
- `ORD-AC-003` — Validasi formulir checkout menolak pengiriman apabila nomor WhatsApp tidak valid atau kolom alamat kosong, serta menampilkan penanda visual merah pada input yang belum valid.
- `ORD-AC-004` — Total belanja dihitung secara transparan: Subtotal Buah + Ongkos Kirim (dengan catatan bahwa ongkos kirim dikonfirmasi via WhatsApp) = Total Pembayaran.
- `ORD-AC-005` — Setelah pesanan terkirim, pengguna diarahkan ke layar sukses yang menyajikan nomor pesanan, petunjuk pembayaran, dan tombol tautan pesan konfirmasi WhatsApp otomatis.

## Edge cases

1. **Perubahan Stok saat Berada di Keranjang**: Jika stok berkurang sebelum checkout diselesaikan, sistem memberikan peringatan halus dan menyesuaikan kuantitas maksimum yang tersedia.
2. **Nomor WhatsApp Salah Ketik**: Input nomor telepon otomatis membersihkan karakter selain angka dan menolak nomor dengan panjang kurang dari 10 digit.
3. **Double Submission**: Tombol penyelesaian pesanan otomatis dinonaktifkan (state loading) setelah ditekan satu kali untuk mencegah timbulnya nomor pesanan ganda.
