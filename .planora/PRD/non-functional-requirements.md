# Kebutuhan Non-Fungsional (NFR) — Yura Sera

Dokumen ini mendefinisikan standar performa, keandalan, keamanan, kompatibilitas, dan aksesibilitas untuk toko buah online Yura Sera.

## 1. Performa dan Kecepatan Respon

- **Waktu Muat Halaman (Page Load Time)**: Halaman beranda dan katalog harus memuat konten visual pertama (First Contentful Paint) dalam waktu di bawah 1,5 detik pada koneksi internet seluler 4G standar.
- **Respon Interaksi Pengguna**: Interaksi klik tombol seperti penambahan buah ke keranjang belanja atau penggantian filter kategori harus merespons dalam waktu kurang dari 100 milidetik.
- **Optimalisasi Media**: Seluruh gambar buah harus dikompresi ke format modern (WebP) dengan ukuran tidak melebihi 200 KB per gambar pada resolusi tampilan kartu produk.

## 2. Keamanan dan Privasi

- **Perlindungan Akses Admin**: Seluruh fungsi dan rute dashboard admin harus terlindungi dengan verifikasi sesi autentikasi yang valid. Upaya akses tanpa hak harus ditolak secara deterministik.
- **Penanganan Data Kontak Pelanggan**: Nomor WhatsApp dan alamat pengiriman pelanggan hanya dapat diakses oleh admin toko untuk keperluan pemrosesan pesanan dan tidak boleh diekspos ke publik atau indeks mesin pencari.
- **Sanitasi Masukan**: Seluruh formulir (pencarian, formulir checkout, formulir produk) harus melewati validasi dan sanitasi ketat untuk mencegah serangan injeksi skrip berbahaya (XSS).

## 3. Kompatibilitas dan Responsivitas

- **Perangkat Mobile**: Antarmuka harus dioptimalkan untuk layar ponsel pintar dengan lebar mulai dari 360px ke atas tanpa ada pemotongan teks atau elemen geser horizontal yang tidak disengaja.
- **Perangkat Desktop**: Antarmuka harus memanfaatkan ruang layar komputer (1024px hingga 1920px) secara proporsional dengan tata letak kisi (grid) yang rapi.
- **Peramban Web**: Mendukung versi modern Google Chrome, Safari, Mozilla Firefox, dan Microsoft Edge pada sistem operasi Android, iOS, Windows, dan macOS.

## 4. Aksesibilitas (A11y)

- **Kontras Warna**: Teks pada tombol aksi utama (hijau segar) dan aksen oranye harus memenuhi rasio kontras minimal 4,5:1 terhadap warna latar belakang putih/terang untuk memastikan keterbacaan yang optimal.
- **Elemen Interaktif**: Seluruh tombol dan tautan memiliki ukuran target sentuh minimal 44x44 piksel pada perangkat layar sentuh.
- **Deskripsi Gambar**: Setiap foto buah wajib menyertakan atribut deskripsi alternatif (`alt`) yang bermakna untuk pembaca layar (screen reader).

## 5. Keandalan dan Ketersediaan

- **Ketersediaan Layanan**: Layanan etalase pelanggan harus memiliki tingkat uptime minimal 99,5% agar pembeli dapat mengakses katalog kapan pun.
- **Ketahanan Jaringan**: Apabila terjadi gangguan koneksi sementara saat proses pengiriman pesanan, antarmuka harus menampilkan pesan kesalahan yang ramah dan menyediakan opsi mencoba kembali tanpa menghilangkan data formulir yang telah diisi.
