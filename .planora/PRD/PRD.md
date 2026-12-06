# PRD — Yura Sera (Toko Buah Online)

Dokumen Spesifikasi Kebutuhan Produk (Product Requirements Document) untuk platform toko buah online **Yura Sera**.

## 1. Ringkasan

Yura Sera adalah platform e-commerce berbasis web yang dirancang khusus untuk mempermudah masyarakat membeli aneka buah segar secara online dan membantu pemilik toko dalam mengelola katalog, inventaris stok, serta alur pesanan pelanggan. Platform ini mengutamakan kemudahan navigasi, visual buah yang segar, transaksi tanpa hambatan melalui fitur belanja tanpa akun (guest checkout), verifikasi pembayaran transfer/COD yang transparan, dan komunikasi langsung via WhatsApp.

## 2. Latar belakang dan masalah

Membeli buah segar secara konvensional seringkali memerlukan waktu perjalanan ke toko fisik atau pasar, dengan ketidakpastian ketersediaan stok buah yang sedang dicari. Di sisi lain, pemesanan manual lewat pesan teks (chat) yang tidak terstruktur rawan kesalahan pencatatan item pesanan, salah hitung total belanja, kesulitan pelacakan status pesanan oleh pelanggan, serta menyulitkan pemilik toko dalam merekap laporan penjualan harian dan pembaruan stok.

Yura Sera hadir untuk mengatasi permasalahan tersebut dengan menghadirkan etalase digital interaktif, pencatatan pesanan otomatis yang menghasilkan nomor pesanan unik, penghitungan kuantitas per satuan yang fleksibel (kg, gram, buah, paket), dan dashboard admin yang terpusat.

## 3. Tujuan

1. Menyediakan etalase buah segar online yang responsif, cepat, dan ramah pengguna di perangkat mobile maupun desktop.
2. Memfasilitasi alur belanja yang ringkas tanpa mewajibkan pendaftaran akun bagi pelanggan yang ingin bertransaksi cepat.
3. Memberikan transparansi status pemesanan (Menunggu Konfirmasi, Diproses, Dikirim, Selesai) secara real-time.
4. Menyediakan sistem administrasi terpadu bagi pemilik toko untuk mengelola produk, stok, pesanan, dan rekap penjualan.
5. Membangun fondasi arsitektur perangkat lunak yang bersih, teruji, dan siap dikembangkan untuk integrasi payment gateway otomatis serta ekspedisi logistik di fase lanjutan.

## 4. Non-goals

1. Tidak mencakup pengembangan aplikasi mobile native (iOS / Android terpisah) pada rilis awal; fokus utama adalah Progressive Web Experience yang optimal di browser ponsel dan komputer.
2. Tidak mencakup integrasi payment gateway otomatis pihak ketiga (seperti auto-debit, kartu kredit, atau virtual account perbankan otomatis) pada rilis awal; pembayaran menggunakan transfer bank manual dan Cash on Delivery (COD) yang dikonfirmasi admin.
3. Tidak mencakup integrasi kurir instan berbasis API otomatis (seperti auto-dispatch GoSend/GrabExpress) pada rilis awal; ongkos kirim dikonfirmasi manual oleh admin melalui WhatsApp sesuai kesepakatan area pengiriman.
4. Tidak mencakup sistem multi-vendor (marketplace); toko hanya dikelola oleh satu pemilik/manajemen toko (single-merchant).

## 5. Target pengguna

1. **Pelanggan Umum (Pembeli Buah)**: Konsumen rumah tangga, pekerja kantoran, atau pelaku bisnis kuliner yang membutuhkan buah segar berkualitas tinggi dengan kemudahan pemesanan melalui smartphone.
2. **Pemilik Toko & Staf Operasional (Admin)**: Pengelola toko Yura Sera yang bertanggung jawab atas ketersediaan stok buah, pemrosesan pesanan masuk, konfirmasi pembayaran, pengiriman, serta pemantauan performa bisnis.

## 6. Scope

### Dalam Lingkup (In-Scope)
- Halaman depan (beranda dan katalog) berbasis visual mockup `yura-sera-homepage.html` dan logo resmi `logo_yurabuah.png`, dilengkapi topbar adaptif, hero gradasi hangat dengan tombol aksi keemasan, 4 kartu kategori visual, etalase produk unggulan 2-5 kolom responsif, banner promo kembar, 4 pilar keunggulan, dan footer lengkap toko.
- Halaman detail produk lengkap dengan stok real-time dan deskripsi manfaat/kesegaran buah.
- Keranjang belanja interaktif dengan pengaturan kuantitas langsung.
- Formulir checkout ringkas (Nama, Nomor WhatsApp aktif, Alamat lengkap, Pilihan pembayaran: Transfer Manual / COD).
- Pembuatan nomor pesanan unik secara otomatis dan halaman pelacakan status pesanan.
- Tombol integrasi komunikasi langsung ke WhatsApp admin toko dengan nomor kontak resmi 0813-7347-2368 (+62 813-7347-2368).
- Autentikasi dan kontrol akses admin yang aman.
- Halaman autentikasi masuk (`/login`) dan pendaftaran (`/signup`) berbasis visual mockup Yura Sera split-tone (hero banner `#17603B`, aksen buah `#F2A33A` & `#C5E063`, kartu sheet `#FFFDF8`), berbahasa Indonesia, mendukung Google Sign-In & Email/Password, serta menyediakan kontrol intip kata sandi dan navigasi kembali ke katalog toko.
- Dashboard admin: ringkasan omzet, daftar pesanan aktif, manajemen produk (CRUD + stok), pengelolaan banner foto hero beranda mandiri (`/admin/banner`), dan laporan penjualan (harian, mingguan, bulanan).
- Profil akun pengguna terdaftar dengan data identitas lengkap termasuk kolom nomor WhatsApp aktif yang dapat dilihat oleh pengguna dan admin.

### Luar Lingkup (Out-of-Scope Rilis Awal)
- Pemotongan saldo otomatis / e-wallet in-app.
- Notifikasi SMS broadcast berbayar (digantikan oleh tautan pesan WhatsApp).
- Sistem langganan berkala (subscription delivery).

## 7. Risiko

1. **Risiko Penurunan Kualitas/Kesegaran Buah**: Buah adalah komoditas segar yang mudah rusak.
   - *Mitigasi*: Menampilkan status stok aktual, batasan area pengiriman lokal, dan instruksi konfirmasi pesanan cepat via WhatsApp.
2. **Risiko Pesanan Palsu pada Pembayaran COD**: Pembeli memesan tanpa komitmen pembayaran awal.
   - *Mitigasi*: Admin melakukan verifikasi nomor WhatsApp sebelum pesanan diproses dan dikirim.
3. **Risiko Inkonsistensi Stok saat Jam Sibuk**: Dua pelanggan memesan produk yang sama dengan sisa stok terbatas.
   - *Mitigasi*: Validasi kuantitas saat checkout dan reservasi stok otomatis saat pesanan dibuat.

## 8. Definition of done

1. Seluruh kebutuhan fungsional dalam dokumen fitur (`KAT`, `ORD`, `TRK`, `ADM-PROD`, `ADM-ORD`) terimplementasi dan lulus uji kriteria penerimaan.
2. Antarmuka responsif di resolusi mobile (360px+) dan desktop (1280px+) sesuai panduan desain [UI/design-direction.md](../UI/design-direction.md).
3. Bebas dari kebocoran kode metadata teknis pada salinan antarmuka pengguna (UI copy hygiene).
4. Alur transaksi ujung-ke-ujung (Katalog -> Keranjang -> Checkout -> Pelacakan Pesanan -> Pemrosesan Admin) berjalan tanpa kendala teknis.
5. Seluruh checklist tugas di [EXECUTION/TODO.md](../EXECUTION/TODO.md) selesai diverifikasi dengan bukti kelulusan yang valid.
