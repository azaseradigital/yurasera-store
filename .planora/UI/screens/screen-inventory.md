# Inventaris Layar Antarmuka — Yura Sera

Daftar seluruh layar antarmuka pengguna untuk toko buah online Yura Sera, dilengkapi pemetaan terhadap kebutuhan fungsional PRD.

## Daftar Layar Pengguna dan Pemetaan Kebutuhan

| ID Layar | Nama Layar | Target Pengguna | Kebutuhan PRD Terkait | Dokumen Spesifikasi |
| :--- | :--- | :--- | :--- | :--- |
| `SCR-KAT-01` | Beranda dan Katalog Buah | Publik / Pelanggan | `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `BAN-FR-003` | [beranda-dan-katalog.md](beranda-dan-katalog.md) |
| `SCR-KAT-02` | Rincian Detail Buah | Publik / Pelanggan | `KAT-FR-004` | [detail-produk.md](detail-produk.md) |
| `SCR-ORD-01` | Keranjang dan Checkout | Pelanggan | `ORD-FR-001`, `ORD-FR-002`, `ORD-FR-003`, `ORD-FR-004`, `ORD-FR-005` | [keranjang-dan-checkout.md](keranjang-dan-checkout.md) |
| `SCR-TRK-01` | Pelacakan Pesanan | Publik / Pelanggan | `TRK-FR-001`, `TRK-FR-002`, `TRK-FR-003` | [pelacakan-pesanan.md](pelacakan-pesanan.md) |
| `SCR-ADM-01` | Dashboard & Manajemen Admin | Pemilik Toko / Admin | `PROD-FR-001`, `PROD-FR-002`, `PROD-FR-003`, `PROD-FR-004`, `MGT-FR-001`, `MGT-FR-002`, `MGT-FR-003`, `MGT-FR-004` | [dashboard-admin.md](dashboard-admin.md) |
| `SCR-ADM-02` | Kelola Banner Beranda | Pemilik Toko / Admin | `BAN-FR-001`, `BAN-FR-002`, `BAN-FR-003` | [dashboard-admin.md](dashboard-admin.md) |
| `SCR-USR-01` | Profil dan Akun Pengguna | Pelanggan & Admin | `USR-FR-001`, `USR-FR-002`, `USR-FR-003` | [profil-pengguna.md](profil-pengguna.md) |
| `SCR-AUTH-01` | Masuk dan Pendaftaran Akun | Pelanggan & Admin | `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-FR-005` | [halaman-login.md](halaman-login.md) |

## Salinan UI Bersih

Seluruh elemen judul halaman, label tombol, dan placeholder pada setiap layar di atas menggunakan bahasa Indonesia yang bersih tanpa menampilkan kode ID layar (`SCR-*`) atau kode kebutuhan PRD (`*-FR-*`) kepada pengguna akhir.
