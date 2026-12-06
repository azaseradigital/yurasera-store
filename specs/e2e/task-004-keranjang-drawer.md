# E2E Spec: Keranjang Belanja dan Drawer (TASK-004)

## Target dan Kebutuhan Terkait
- **Task ID**: `TASK-004`
- **Kebutuhan PRD**: `ORD-FR-001`, `ORD-FR-002`, `ORD-AC-001`, `ORD-AC-002`
- **Klasifikasi E2E**: `Recommended`
- **Status**: `Pending`

## Lingkungan & Prasyarat
- Server Next.js & Convex aktif (`npm run dev`) di `http://localhost:3000`.
- Database Convex lokal memuat data seed produk buah Yura Sera.

## Skenario Pengujian Browser
1. **Buka Drawer Keranjang Kosong**:
   - Klik tombol "Keranjang" di header saat belum ada buah yang dipilih.
   - Drawer terbuka dan menampilkan status "Keranjang Masih Kosong" dengan tombol "Mulai Pilih Buah".
2. **Tambah Produk ke Keranjang dari Beranda**:
   - Dari kartu produk (misal: "Mangga Harum Manis"), klik tombol "Tambah ke Keranjang".
   - Drawer otomatis terbuka menampilkan item buah, foto thumbnail, harga per satuan, dan tombol kuantitas.
   - Badge jumlah item di header terisi angka `1`.
3. **Penyesuaian Kuantitas di Drawer**:
   - Klik tombol `+` pada item -> kuantitas menjadi `2` dan subtotal belanja terhitung otomatis.
   - Klik tombol `-` -> kuantitas kembali menjadi `1`.
   - Klik tombol ikon tempat sampah -> item terhapus dan drawer kembali menampilkan state kosong.
4. **Navigasi ke Checkout**:
   - Tambahkan buah ke keranjang, lalu klik tombol "Lanjut ke Pembayaran".
   - Drawer tertutup dan browser diarahkan ke halaman `/checkout`.

## Bukti Pengujian
*(Belum dijalankan - siap dieksekusi via runner browser `/e2e-tester`)*
