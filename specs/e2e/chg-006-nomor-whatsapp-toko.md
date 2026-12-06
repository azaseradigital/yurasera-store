# E2E Specification: Pembaruan Nomor WhatsApp Resmi Toko (CHG-006)

- **Target**: `CHG-006` (Pembaruan nomor kontak WhatsApp resmi toko Yura Sera menjadi 0813-7347-2368)
- **Source Request**: Permintaan pengguna `/planora-change ganti no WA : 0813-7347-2368`
- **Recommendation**: Recommended
- **Status**: Pending
- **Environment**: Local web application (`http://localhost:3000`)
- **Prerequisites**: Server lokal aktif via `npm --prefix apps run dev`

## Skenario Pengujian Browser

### Skenario 1: Tautan WhatsApp Header Toko
1. Buka halaman beranda `http://localhost:3000/`.
2. Temukan ikon obrolan WhatsApp pada bagian kanan header.
3. Pastikan atribut `href` mengarah ke `https://wa.me/6281373472368` dengan parameter teks konsultasi buah.

### Skenario 2: Tombol Melayang (Floating Button) WhatsApp Beranda
1. Buka halaman beranda `http://localhost:3000/`.
2. Periksa tombol melayang berwarna hijau di sudut kanan bawah.
3. Pastikan tombol berlabel "Tanya via WhatsApp" / "WhatsApp" dan atribut `href` mengarah ke `https://wa.me/6281373472368`.

### Skenario 3: Banner Promo dan Kontak Footer
1. Gulir ke bagian Promo 2 "Pengiriman Praktis" di beranda.
2. Pastikan tombol "Info Pengiriman →" mengarah ke `https://wa.me/6281373472368`.
3. Gulir ke bagian footer toko kolom Kontak Kami.
4. Pastikan teks nomor WhatsApp menampilkan `WhatsApp: +62 813-7347-2368`.

### Skenario 4: Tombol Konfirmasi Pesanan Baru (Checkout & Pelacakan)
1. Lakukan checkout pesanan sebagai tamu.
2. Pada layar sukses, periksa tombol "Kirim Bukti / Konfirmasi ke WhatsApp".
3. Pastikan tombol mengarahkan ke `https://wa.me/6281373472368` dengan rincian nomor pesanan, nama, dan total pembayaran.

## Evidence

<!-- Diisi oleh pelaksana /e2e-tester saat skenario dijalankan -->
