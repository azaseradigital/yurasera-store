# E2E Spec: Katalog Buah dan Pencarian (TASK-002)

## Target dan Kebutuhan Terkait
- **Task ID**: `TASK-002`
- **Kebutuhan PRD**: `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `KAT-AC-001`, `KAT-AC-002`, `KAT-AC-003`
- **Klasifikasi E2E**: `Recommended`
- **Status**: `Pending`

## Lingkungan & Prasyarat
- Server Next.js & Convex aktif (`npm run dev`) di `http://localhost:3000`.
- Database Convex lokal memuat data seed produk buah Yura Sera.

## Skenario Pengujian Browser
1. **Navigasi ke Beranda**:
   - Buka `http://localhost:3000`.
   - Pastikan header toko Yura Sera, banner hero, bilah pencarian, dan tombol filter kategori tampil jelas.
2. **Tampilan Grid Katalog**:
   - Pastikan kartu produk buah memuat foto, nama buah, kategori, harga dalam format Rupiah, dan label satuan (misal: `/kg`).
   - Pastikan lencana stok tampil sesuai status (Tersedia, Sisa X, atau Habis).
3. **Filter Kategori**:
   - Klik filter "Buah Lokal" -> hanya buah kategori lokal yang tampil.
   - Klik filter "Buah Impor" -> hanya buah kategori impor yang tampil.
   - Klik filter "Paket Buah" -> paket buah yang tampil.
4. **Pencarian Kata Kunci**:
   - Ketik "Mangga" di kolom pencarian -> kartu Mangga Harum Manis tampil.
   - Klik tombol "Reset" atau hapus teks -> katalog kembali menampilkan seluruh buah.
5. **Responsivitas**:
   - Pada viewport mobile (375px), grid kartu tersusun rapi dalam 2 kolom dan tombol WhatsApp melayang di sudut kanan bawah.

## Bukti Pengujian
*(Belum dijalankan - siap dieksekusi via runner browser `/e2e-tester`)*
