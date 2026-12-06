# Layar: Pelacakan Pesanan — Yura Sera

Spesifikasi antarmuka layar pelacakan status transaksi buah secara mandiri bagi pelanggan toko buah Yura Sera.

## Metadata Layar

- **ID Layar**: `SCR-TRK-01`
- **Kebutuhan Terkait**: `TRK-FR-001`, `TRK-FR-002`, `TRK-FR-003`
- **Rute URL**: `/pesanan/:nomorPesanan` atau `/pesanan`

## Struktur Antarmuka

1. **Kotak Pencarian Nomor Pesanan**:
   - Kolom teks dengan tombol "Cari Status Pesanan".
2. **Kartu Rincian Pesanan**:
   - Nomor Pesanan (contoh: `YS-20261024-0012`).
   - Tanggal dan Waktu Pemesanan.
   - Status Pembayaran: Lencana "Belum Dikonfirmasi" (oranye) atau "Lunas" (hijau).
3. **Indikator Linimasa Status (Progress Stepper)**:
   - Tahap 1: `Menunggu Konfirmasi`
   - Tahap 2: `Sedang Diproses (Pengemasan Buah)`
   - Tahap 3: `Sedang Dikirim oleh Kurir`
   - Tahap 4: `Selesai Diterima`
4. **Daftar Buah yang Dipesan**:
   - Rincian item buah, kuantitas, dan total belanja.
5. **Tombol Tindakan Utama**:
   - Tombol Hijau: "Hubungi Admin via WhatsApp untuk Konfirmasi Pesanan".
