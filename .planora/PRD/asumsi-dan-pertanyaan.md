# Asumsi dan Pertanyaan Terbuka — Yura Sera

Dokumen ini membedakan fakta terkonfirmasi, asumsi kerja, keputusan bisnis, dan pertanyaan yang masih terbuka untuk toko buah online Yura Sera.

## Fakta Terkonfirmasi

1. **Identitas Bisnis**: Nama toko adalah Yura Sera, menjual produk buah segar dengan pilihan satuan kg, gram, butir/buah, dan paket hampers.
2. **Kebutuhan Akses Pengguna**:
   - Pelanggan dapat berbelanja secara langsung tanpa kewajiban membuat akun terlebih dahulu (guest checkout).
   - Admin wajib melakukan login sebelum mengakses data produk, stok, pesanan, dan laporan.
3. **Bahasa Antarmuka**: Seluruh teks antarmuka, notifikasi, dan tombol menggunakan Bahasa Indonesia.
4. **Palet Warna**: Warna primer hijau segar, warna dasar putih bersih, dan aksen oranye hangat.
5. **Nomor Kontak Resmi**: Nomor kontak WhatsApp resmi toko Yura Sera yang terkonfirmasi adalah `0813-7347-2368` (format tautan wa.me: `https://wa.me/6281373472368`).

## Keputusan Bisnis

1. **Verifikasi Pembayaran**: Pembayaran Transfer Bank Manual dan COD tidak otomatis dinyatakan lunas oleh sistem sampai diverifikasi secara manual oleh admin toko.
2. **Penentuan Ongkos Kirim**: Pada rilis awal, ongkos kirim dikonfirmasi manual oleh admin melalui obrolan WhatsApp berdasarkan jarak pengantaran nyata.
3. **Penomoran Pesanan**: Nomor pesanan diformat dengan struktur unik `YS-YYYYMMDD-XXXX` agar mudah dilacak oleh pelanggan dan dicocokkan oleh kasir/admin.

## Asumsi Kerja

1. **Cakupan Pengiriman**: Toko memprioritaskan pelanggan dalam area kota/radius lokal untuk menjamin kualitas kesegaran buah pada hari yang sama (*same-day delivery*).
2. **Ketersediaan WhatsApp**: Sebagian besar calon pembeli di Indonesia memiliki aplikasi WhatsApp terpasang di ponsel pintar mereka untuk konfirmasi belanja.
3. **Kapasitas Katalog**: Katalog awal berkisar antara 20 hingga 100 varian buah dan paket hampers.

## Pertanyaan Terbuka

1. *Kapan integrasi payment gateway otomatis (seperti QRIS / Virtual Account) akan dijadwalkan?*
   - Status: Diagendakan untuk Fase 2 setelah volume transaksi harian mencapai target minimal.
2. *Apakah ada batas minimum total pembelian untuk layanan pesan-antar?*
   - Status: Belum ditetapkan batasan kaku; saat ini seluruh nilai transaksi dilayani dengan penyesuaian ongkos kirim.
