# Komponen: Drawer Keranjang Belanja — Yura Sera

Spesifikasi drawer (side sheet) interaktif untuk meninjau dan mengubah kuantitas item buah yang dipilih sebelum menuju checkout.

## 1. Anatomi Komponen

1. **Header Drawer**:
   - Judul: "Keranjang Belanja".
   - Indikator total jumlah item (contoh: "3 Jenis Buah").
   - Tombol Tutup (ikon silang di pojok kanan atas).
2. **Daftar Baris Item Buah**:
   - Foto thumbnail buah ukuran 56x56 px membulat.
   - Nama Buah dan Satuan Ukur.
   - Harga Satuan dan Subtotal Baris.
   - Pengatur Kuantitas: Tombol minus (`-`), angka jumlah, dan tombol plus (`+`).
   - Tombol Hapus (ikon tempat sampah kecil).
3. **Footer Drawer**:
   - Ringkasan Subtotal Belanja.
   - Informasi Catatan: "Ongkos kirim dikonfirmasi via WhatsApp".
   - Tombol Utama: "Lanjut ke Pembayaran" (warna hijau primer, lebar penuh).

## 2. Status Komponen

- **Status Terisi**: Menampilkan daftar item dan subtotal aktif dengan tombol checkout yang dapat diklik.
- **Status Kosong**: Menampilkan ilustrasi keranjang belanja kosong dengan pesan "Keranjang belanja Anda masih kosong" dan tombol "Mulai Belanja Buah" yang mengarahkan kembali ke katalog.
- **Status Perubahan Kuantitas**: Angka kuantitas diperbarui instan tanpa jeda muat ulang halaman.
