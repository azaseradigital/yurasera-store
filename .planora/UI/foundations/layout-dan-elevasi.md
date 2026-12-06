# Fondasi: Layout, Spacing, dan Elevasi — Yura Sera

Dokumen spesifikasi struktur tata letak, sistem spasi, radius sudut, dan bayangan elevasi toko buah online Yura Sera.

## 1. Sistem Spasi (Spacing Scale)

Sistem spasi kelipatan 4px berbasis Tailwind CSS:
- `space-1` (4px): Jarak antar teks dan ikon kecil.
- `space-2` (8px): Padding badge, jarak tombol tambah/kurang kuantitas.
- `space-3` (12px): Padding dalam input formulir teks.
- `space-4` (16px): Padding internal kartu produk, jarak antar kartu di mobile.
- `space-6` (24px): Padding kontainer halaman, jarak antar section beranda.
- `space-8` (32px): Jarak vertikal antar bagian besar di desktop.

## 2. Tata Letak Grid dan Responsivitas

- **Mobile (< 640px)**:
  - Lebar kontainer: 100% dengan padding horizontal 16px.
  - Kisi Katalog: 2 kolom kartu buah (`grid-cols-2 gap-3`), memastikan efisiensi penjelajahan di layar ponsel.
- **Tablet (640px - 1023px)**:
  - Kisi Katalog: 3 kolom kartu buah (`grid-cols-3 gap-4`).
- **Desktop (>= 1024px)**:
  - Maksimal lebar konten: `max-w-6xl` (1152px) terpusat di tengah layar.
  - Kisi Katalog: 4 kolom kartu buah (`grid-cols-4 gap-6`).

## 3. Sudut Membulat (Border Radius)

- `radius-sm` (6px): Badge ketersediaan stok, tag kategori.
- `radius-md` (8px): Input formulir teks, tombol aksi, thumbnail foto di tabel.
- `radius-lg` (12px): Kartu produk, modal konfirmasi, drawer keranjang belanja.
- `radius-full` (9999px): Tombol bulat pemilih kuantitas (+/-), lencana jumlah pesanan.

## 4. Elevasi dan Bayangan (Shadows)

- `shadow-sm`: Digunakan pada kartu produk dalam status diam (*default state*) untuk memberikan sedikit pemisahan visual dari latar belakang.
- `shadow-md`: Digunakan saat kartu produk disentuh/hover pada layar desktop.
- `shadow-lg`: Digunakan untuk drawer keranjang belanja yang meluncur dari samping atau bawah layar dan sticky bottom checkout bar.
