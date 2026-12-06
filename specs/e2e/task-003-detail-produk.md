# E2E Spec: Detail Produk Buah (TASK-003)

## Target dan Kebutuhan Terkait
- **Task ID**: `TASK-003`
- **Kebutuhan PRD**: `KAT-FR-004`, `KAT-AC-004`
- **Klasifikasi E2E**: `Recommended`
- **Status**: `Pending`

## Lingkungan & Prasyarat
- Server Next.js & Convex aktif (`npm run dev`) di `http://localhost:3000`.
- Database Convex lokal memuat data seed produk buah Yura Sera.

## Skenario Pengujian Browser
1. **Navigasi ke Halaman Detail**:
   - Dari beranda, klik kartu produk "Mangga Harum Manis".
   - Browser beralih ke `/produk/:id`.
   - Pastikan foto buah, nama buah, kategori, harga, satuan (`/kg`), sisa stok, dan deskripsi khasiat tampil lengkap.
2. **Pengatur Kuantitas Pembelian**:
   - Klik tombol tambah (`+`) kuantitas -> angka kuantitas bertambah dan subtotal harga terhitung otomatis.
   - Klik tombol kurangi (`-`) kuantitas -> angka kuantitas berkurang (minimal 1).
   - Pastikan kuantitas tidak dapat melebihi batas stok tersedia.
3. **Penanganan Produk Habis**:
   - Buka halaman produk dengan stok 0 (misal: "Anggur Merah Red Globe").
   - Pastikan lencana "Stok Habis" muncul dan tombol pemesanan dinonaktifkan dengan pesan ramah.
4. **Navigasi Kembali**:
   - Klik tombol "Kembali ke Katalog Buah" -> browser kembali ke beranda dengan riwayat yang rapi.

## Bukti Pengujian
*(Belum dijalankan - siap dieksekusi via runner browser `/e2e-tester`)*
