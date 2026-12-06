# Komponen: Tabel Pesanan Admin — Yura Sera

Spesifikasi tabel operasional pesanan pelanggan untuk dashboard admin toko buah online Yura Sera.

## 1. Struktur Kolom Tabel

1. **Nomor Pesanan & Waktu**:
   - Kode unik pesanan (contoh: `YS-20261024-0012`).
   - Tanggal dan jam masuk (contoh: "24 Okt 2026, 14:30").
2. **Kontak Pelanggan**:
   - Nama pemesan.
   - Tombol cepat ikon WhatsApp berwarna hijau untuk membuka obrolan langsung.
3. **Ringkasan Item**:
   - Rangkuman buah yang dibeli (contoh: "Mangga 2 kg, Apel 1 kg").
4. **Total Belanja & Pembayaran**:
   - Nominal total Rupiah.
   - Badge Metode: "Transfer" atau "COD".
   - Badge Status Pembayaran: "Lunas" (latar hijau) atau "Belum Dikonfirmasi" (latar oranye).
5. **Status Pemrosesan**:
   - Menu dropdown cepat untuk memperbarui tahapan: `Menunggu Konfirmasi`, `Diproses`, `Dikirim`, `Selesai`.
6. **Aksi**:
   - Tombol "Lihat Rincian" untuk membuka modal detail alamat pengiriman dan bukti transfer.

## 2. Responsivitas

- **Layar Desktop**: Tabel disajikan secara lengkap dengan pembagian kolom proporsional.
- **Layar Mobile**: Baris tabel ditransformasikan menjadi kartu ringkasan pesanan vertikal yang mudah dibaca dengan jemari layar sentuh.
