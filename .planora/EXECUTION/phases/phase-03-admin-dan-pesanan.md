# Fase 03: Dashboard dan Manajemen Admin — Yura Sera

Fase implementasi autentikasi admin, dashboard operasional toko, manajemen produk buah (CRUD), pembaruan status pesanan dan pembayaran, serta ringkasan laporan penjualan.

## Hasil

Pemilik toko memiliki akses dashboard terpisah yang aman untuk mengelola data produk buah, memantau pesanan masuk secara real-time, memperbarui status pengiriman dan pembayaran, menghubungi pembeli via WhatsApp, serta melihat rekapitulasi omzet penjualan harian, mingguan, dan bulanan.

## Dependensi

- Ketersediaan entitas pesanan dan katalog dari [phase-02-keranjang-dan-checkout.md](phase-02-keranjang-dan-checkout.md).

## Referensi requirement dan pengalaman

- Requirement PRD: `PROD-FR-001`, `PROD-FR-002`, `PROD-FR-003`, `PROD-FR-004`, `MGT-FR-001`, `MGT-FR-002`, `MGT-FR-003`, `MGT-FR-004`, `USR-FR-001`, `USR-FR-002`, `USR-FR-003`, `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-FR-005`, `AUTH-FR-006`, `BAN-FR-001`, `BAN-FR-002`, `BAN-FR-003`, `PROD-AC-001`, `PROD-AC-002`, `PROD-AC-003`, `PROD-AC-004`, `MGT-AC-001`, `MGT-AC-002`, `MGT-AC-003`, `MGT-AC-004`, `USR-AC-001`, `USR-AC-002`, `USR-AC-003`, `AUTH-AC-001`, `AUTH-AC-002`, `AUTH-AC-003`, `AUTH-AC-004`, `AUTH-AC-005`, `BAN-AC-001`, `BAN-AC-002`, `BAN-AC-003`
- Panduan Layar: [UI/screens/dashboard-admin.md](../../UI/screens/dashboard-admin.md), [UI/screens/profil-pengguna.md](../../UI/screens/profil-pengguna.md), [UI/screens/halaman-login.md](../../UI/screens/halaman-login.md)
- Komponen UI: [UI/components/tabel-pesanan.md](../../UI/components/tabel-pesanan.md)

## Workflow eksekusi

- `feature` untuk otorisasi admin, mutasi CRUD produk, pembaruan status pesanan, kalkulasi metrik omzet, kolom nomor WhatsApp pada profil pengguna, redesain antarmuka login/autentikasi berbasis visual mockup split-tone, dan penyelarasan alur redirect logout ke beranda.
- `ui-design` untuk antarmuka dashboard operasional, kartu ringkasan omzet, modal formulir buah, tabel pesanan responsif, kartu profil akun pengguna, dan antarmuka masuk split-tone Yura Sera (hero hijau #17603B, aksen buah #F2A33A & #C5E063, kartu sheet krem #FFFDF8).

## Pekerjaan

1. Menerapkan kontrol akses rute `/admin` berbasis autentikasi dan peran (role) Admin.
2. Membangun halaman kelola produk: formulir tambah/ubah buah, pengaturan satuan jual, dan pembaruan stok cepat.
3. Membangun tabel manajemen pesanan dengan filter status, dropdown pembaruan tahapan, dan tombol cepat WhatsApp pelanggan.
4. Membangun kartu ringkasan omzet harian, mingguan, dan bulanan yang dihitung dari pesanan berstatus lunas.
5. Menambahkan atribut nomor WhatsApp pada profil pengguna terdaftar serta menyajikan tampilannya di halaman akun (`/account`) dan panel admin.
6. Meredesain halaman masuk (`/login`) dan pendaftaran (`/signup`) dengan identitas merek toko buah Yura Sera, tombol Google bersalinan Indonesia, kontrol intip kata sandi, dan navigasi kembali ke katalog toko.
7. Menyelaraskan alur pengalihan pasca-logout dari halaman profil akun dan header admin agar langsung menuju Beranda (`/`) dalam kondisi pengunjung tamu.
8. Mengimplementasikan redesain antarmuka halaman login selaras dengan visual mockup `Redesain Login Yura Sera.html` (hero banner `#17603B`, aksen buah `#F2A33A` & `#C5E063`, eyebrow limau, headline 32px, kartu sheet `#FFFDF8` dengan rounded-t 28px, tombol masuk 54px, tombol Google 52px, footer pendaftaran).
9. Membangun halaman pengelolaan banner hero beranda (`/admin/banner`) dengan dukungan upload foto dari HP/komputer dan sinkronisasi tampilan beranda secara real-time.

## Kriteria keluar

- Rute admin terlindungi secara ketat dari akses publik tanpa login.
- Perubahan harga atau stok produk oleh admin langsung tersinkronisasi ke katalog pelanggan.
- Pembaruan status pesanan (misal menjadi 'Diproses' atau 'Dikirim') langsung terlihat pada halaman pelacakan pelanggan.
- Perhitungan omzet pada dashboard akurat dan hanya bersumber dari transaksi yang sah.
- Kolom nomor WhatsApp tersimpan pada entitas profil pengguna dan dapat dilihat dengan benar oleh pengguna maupun admin toko.
- Halaman masuk dan pendaftaran tampil profesional, selaras dengan visual mockup split-tone Yura Sera, berbahasa Indonesia, dan berfungsi mulus di perangkat mobile dan desktop.
- Aksi keluar dari akun (logout) langsung mengarahkan pengguna ke beranda toko (`/`) dengan status sesi bersih dan siap berbelanja langsung sebagai tamu.
- Admin dapat memperbarui foto banner hero beranda secara mandiri dan hasilnya langsung tampil di halaman depan.
