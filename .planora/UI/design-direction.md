# Panduan Desain Antarmuka — Yura Sera

Panduan arah visual dan prinsip interaksi antarmuka pengguna untuk toko buah online **Yura Sera**.

## 1. Visi Desain dan Atribut Merek

Yura Sera mengusung kepribadian merek yang:
- **Segar & Alami**: Menonjolkan warna hijau dedaunan dan buah-buahan ranum yang membangkitkan selera.
- **Bersih & Rapi**: Tata letak lapang tanpa elemen dekoratif yang mengganggu fokus pelanggan dalam memilih buah.
- **Hangat & Terpercaya**: Aksen oranye buah jeruk/pepaya yang memberikan rasa ramah dan bersahabat.
- **Cepat & Tanpa Hambatan**: Navigasi ringkas dengan jalur pemesanan belanja langsung yang efisien di layar ponsel.

## 2. Tiga Keputusan Identitas Pembeda (Anti-Generic Signature)

Untuk menghindari tampilan antarmuka generik buatan AI, Yura Sera menetapkan tiga keputusan visual khas:
1. **Fotografi Buah Alami sebagai Pusat Perhatian (Focal Hero)**: Kartu produk tidak menggunakan ilustrasi vektor abstrak atau ikon kartun, melainkan foto asli buah segar dengan latar netral bersih dan rasio aspek 1:1 yang seragam.
2. **Badge Satuan Jual Terintegrasi (Unit Weight Pill)**: Satuan harga buah (misal: "per kg", "per 500 gram", "per paket") diletakkan tepat di samping label harga dengan gaya visual tag yang kontras dan mudah dipindai mata, mencegah kebingungan takaran belanja.
3. **Penyederhanaan Alur Aksi Tunggal (Floating Sticky Action Bar)**: Pada tampilan mobile, tombol aksi keranjang belanja dan checkout melayang secara tetap (*sticky bottom bar*) dengan latar belakang putih berbayang lembut dan kontras tinggi, memastikan jempol pengguna dapat menuntaskan transaksi tanpa perlu menggulir kembali ke atas layar.

## 3. Hierarki Warna (Aturan 60:30:10)

- **Warna Dominan (60%) — Putih Bersih & Abu-abu Terang (`#FFFFFF`, `#F8FAF7`)**: Digunakan untuk latar belakang halaman, kartu produk, dan area konten utama untuk memberikan kesan lapang dan higienis.
- **Warna Pendukung (30%) — Hijau Segar Daun (`#15803D` / Emerald Green)**: Digunakan untuk bilah navigasi utama, tombol aksi primer ("Beli Sekarang", "Tambah ke Keranjang"), judul kategori, dan ikon status ketersediaan.
- **Warna Aksen (10%) — Oranye Buah Hangat (`#EA580C` / Citrus Amber)**: Digunakan khusus untuk lencana diskon/promo, status pesanan 'Menunggu Konfirmasi', indikator stok menipis, dan penanda kuantitas keranjang belanja.

## 4. Tipografi

- **Font Keluarga Utama**: Menggunakan font sans-serif modern yang netral, mudah dibaca, dan berbobot seimbang (Inter atau sistem font bawaan OS).
- **Hirarki Ukuran**:
  - Judul Halaman / Banner: 24px - 30px (Bold)
  - Judul Kartu Produk / Nama Buah: 16px - 18px (Semi-Bold)
  - Harga Produk: 16px - 18px (Bold, warna hijau primer)
  - Teks Badan / Deskripsi: 14px (Regular, kontras abu gelap `#374151`)
  - Label Satuan & Metadata: 12px (Medium, abu-abu netral `#6B7280`)

## 5. Yang Dihindari Secara Sengaja (Anti-Patterns)

- Dilarang menggunakan efek gradien neon yang berlebihan atau efek kaca buram (*glassmorphism*) yang menyulitkan keterbacaan teks di bawah sinar matahari.
- Dilarang menggunakan animasi transisi yang lambat atau dekoratif tanpa fungsi praktis.
- Dilarang menyembunyikan informasi stok buah di balik menu tersembunyi.
- Dilarang menempatkan kode pelacakan teknis internal pada teks antarmuka yang dilihat oleh pembeli.
