# Urutan Pengiriman Fitur — Yura Sera

Dokumen ini menjelaskan urutan pembangunan fitur berdasarkan ketergantungan (*dependency ordering*) dan prinsip irisan vertikal (*vertical slice*) yang dapat diuji.

## Urutan Pengiriman dan Alasan Dependensi

```
TASK-001 (Skema Database)
  └─► TASK-002 (Katalog Buah)        ─ Bergantung pada tabel produk
  └─► TASK-003 (Detail Produk)       ─ Bergantung pada tabel produk
        └─► TASK-004 (Keranjang)     ─ Bergantung pada data produk aktif
              └─► TASK-005 (Checkout)─ Bergantung pada keranjang & pesanan
                    └─► TASK-006 (Pelacakan + WhatsApp) ─ Bergantung pada data pesanan

TASK-007 (Autentikasi Admin)          ─ Dibangun bersamaan dengan fondasi backend
  └─► TASK-008 (CRUD Produk Admin)   ─ Bergantung pada sesi admin
  └─► TASK-009 (Pesanan Admin)       ─ Bergantung pada sesi admin + TASK-005
        └─► TASK-010 (Laporan Omzet) ─ Bergantung pada data pesanan lunas
  └─► CHG-001 (Profil WhatsApp User) ─ Bergantung pada autentikasi & profil akun
  └─► CHG-002 (Redesain Halaman Login) ─ Bergantung pada autentikasi & desain antarmuka
  └─► CHG-003 (Logout Redirect Beranda) ─ Bergantung pada navigasi autentikasi
  └─► CHG-004 (Redesain UI Login Mockup) ─ Bergantung pada CHG-002 & visual mock Yura Sera
  └─► CHG-005 (Redesain Beranda & Katalog) ─ Bergantung pada TASK-002 & visual mockup yura-sera-homepage.html
  └─► CHG-006 (Pembaruan Nomor WhatsApp Resmi Toko) ─ Bergantung pada CHG-005 & seluruh titik kontak WhatsApp
  └─► CHG-007 (Manajemen Banner Hero Beranda di Admin) ─ Bergantung pada TASK-007, CHG-005 & skema storeSettings
```

## Irisan Vertikal End-to-End (Minimum Viable Slice)

Irisan vertikal terkecil yang membuktikan nilai bisnis utama Yura Sera adalah:

**TASK-001 → TASK-002 → TASK-004 → TASK-005 → TASK-006**

Selesainya lima tugas ini membuktikan bahwa:
- Pelanggan dapat menemukan, memilih, dan memesan buah segar.
- Nomor pesanan terbuat dan tersimpan.
- Koordinasi WhatsApp berjalan.

Penambahan TASK-007 hingga TASK-010 melengkapi kapabilitas operasional sisi toko.

## Pekerjaan Paralel yang Aman

Berikut pekerjaan yang dapat berjalan paralel tanpa konflik:
- `TASK-002` dan `TASK-003` dapat dikerjakan bersamaan setelah `TASK-001` selesai.
- `TASK-007` dapat dikerjakan bersamaan dengan `TASK-004` karena tidak ada ketergantungan langsung.
