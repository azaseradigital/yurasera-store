# Fitur: Katalog dan Pencarian Produk

Dokumen spesifikasi untuk penjelajahan katalog buah segar, pencarian kata kunci, penyaringan kategori, dan tampilan informasi detail produk toko buah Yura Sera.

## Tujuan

Memfasilitasi calon pembeli untuk menemukan produk buah segar yang diinginkan dengan cepat, melihat rincian harga per satuan, mengecek ketersediaan stok aktual, dan mempelajari deskripsi manfaat buah sebelum melakukan pembelian.

## User stories

- Sebagai pembeli, saya ingin melihat daftar buah segar lengkap dengan foto dan harga yang jelas agar saya dapat memilih buah yang dibutuhkan.
- Sebagai pembeli, saya ingin menyaring buah berdasarkan kategori (misalnya: Buah Lokal, Buah Impor, Paket Buah Segar) agar pencarian saya lebih terfokus.
- Sebagai pembeli, saya ingin mencari buah dengan mengetikkan nama buah di kolom pencarian agar saya langsung menemukan produk secara spesifik.
- Sebagai pembeli, saya ingin melihat halaman detail produk untuk mengetahui sisa stok dan deskripsi kualitas buah sebelum memasukkannya ke keranjang belanja.

## Kebutuhan fungsional

- `KAT-FR-001` — Sistem harus menampilkan katalog produk buah dengan informasi nama, foto representatif, harga dalam Rupiah, satuan pembelian (kg, gram, buah, atau paket), label ketersediaan stok, dan badge kualitas (misal: "Segar", "Pilihan").
- `KAT-FR-002` — Sistem harus menyediakan fitur pencarian teks instan responsif di header yang mencocokkan kata kunci terhadap nama dan deskripsi buah, dilengkapi tombol pencarian dan pembersihan kata kunci.
- `KAT-FR-003` — Sistem harus menyediakan filter kategori produk interaktif (Buah Lokal, Buah Impor, Buah Potong, Paket Buah) yang dapat dipilih melalui navigasi sub-menu maupun kartu kategori visual.
- `KAT-FR-004` — Sistem harus menyediakan tampilan rincian detail produk yang menyajikan deskripsi lengkap, foto resolusi tinggi, satuan ukur, dan sisa stok terkini.
- `KAT-FR-005` — Sistem harus menampilkan hero banner bergradasi alami dengan tajuk "Buah Segar, Pilihan Terbaik untuk Keluarga", tombol aksi belanja cepat ke katalog, dan badge jaminan "Segar Alami Berkualitas".
- `KAT-FR-006` — Sistem harus menampilkan banner promosi kembar (Promo Spesial & Pengiriman Praktis) serta 4 pilar keunggulan layanan toko (Pilihan Buah Segar, Kualitas Diperhatikan, Pengiriman Praktis, Layanan Pelanggan).
- `KAT-FR-007` — Sistem harus menyajikan identitas merek toko dengan logo resmi `logo_yurabuah.png`, nama "YURA SERA", dan slogan "Buah Segar, Hidup Lebih Sehat" di header atas dan footer.

## Kriteria penerimaan

- `KAT-AC-001` — Pada halaman beranda, kartu produk memuat badge status ("Segar" / "Pilihan"), foto produk buah yang jernih, nama produk, satuan berat, harga tebal berwarna hijau tua (#075b38), dan tombol "+ Tambah ke Keranjang" yang responsif.
- `KAT-AC-002` — Pencarian teks menampilkan hasil yang sesuai dalam waktu kurang dari 500 milidetik saat pengguna mengetik kata kunci atau menekan tombol Cari, serta menampilkan pesan ramah jika produk tidak ditemukan.
- `KAT-AC-003` — Apabila kategori dipilih (baik via sub-navigasi maupun kartu visual kategori), etalase katalog secara reaktif hanya menampilkan produk yang relevan dengan kategori tersebut.
- `KAT-AC-004` — Pada produk dengan stok kosong, tombol aksi pemesanan dinonaktifkan dan label status kehabisan stok ditampilkan secara jelas tanpa merusak tata letak kartu.
- `KAT-AC-005` — Halaman beranda responsif penuh pada resolusi ponsel (< 620px) dengan form pencarian adaptif, sub-menu kategori yang dapat digulir horizontal, grid produk 2 kolom yang rapi, dan tombol aksi dengan target sentuh minimal 44px.

## Edge cases

1. **Hasil Pencarian Tidak Ditemukan**: Sistem menampilkan ilustrasi ramah dengan pesan bahwa buah yang dicari belum tersedia, disertai rekomendasi produk populer lainnya.
2. **Foto Produk Gagal Dimuat**: Sistem menampilkan placeholder visual cadangan bergambar buah netral tanpa mengganggu teks nama dan harga.
3. **Koneksi Terputus saat Memuat Katalog**: Sistem menampilkan tombol coba lagi dengan penanganan status jaringan yang informatif.
