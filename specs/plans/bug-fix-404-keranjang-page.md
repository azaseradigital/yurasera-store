# Rencana Perbaikan: Penambahan Halaman Keranjang Belanja (/keranjang)

## 1. Identifikasi dan Klasifikasi

- **Intent**: Bug Fix & New Page (Mencegah HTTP 404 pada rute `/keranjang`)
- **Backend Convex**: Tidak ada perubahan backend (logika keranjang dikelola di sisi klien melalui `CartProvider` dan `localStorage`).
- **Frontend UI**: Ya, membuat halaman rute baru `apps/app/(main)/keranjang/page.tsx` dan merapikan tautan navigasi di `apps/components/site-header.tsx`.
- **Target Deployment**: Lokal runtime Next.js.
- **Konservasi Data**: Menjaga keranjang belanja pengguna yang sudah tersimpan di `localStorage`.

---

## 2. Deskripsi Masalah

### Gejala yang Teramati
Ketika pengguna berada di halaman akun (`/account`) dan mengklik tombol "Lihat Keranjang" (atau mengakses langsung rute `/keranjang`), browser menampilkan error:
```
keranjang:1 Failed to load resource: the server responded with a status of 404 (Not Found)
```
Hal ini terjadi karena aplikasi sebelumnya hanya menyediakan keranjang berupa *drawer/sheet* modal (`CartSheet`), namun belum memiliki halaman rute mandiri `apps/app/(main)/keranjang/page.tsx`.

---

## 3. Desired Behavior

1. **Rute `/keranjang` Tersedia dan Berfungsi Penuh**:
   - Menampilkan halaman lengkap keranjang belanja dengan rincian buah yang dipilih, foto buah, harga satuan, kontrol kuantitas (+ / -), tombol hapus item, dan subtotal per item.
   - Jika keranjang kosong, menampilkan pesan ramah dan tombol "Mulai Pilih Buah" yang mengarahkan ke katalog (`/`).
   - Menyediakan kartu "Ringkasan Belanja" dengan tombol "Lanjut ke Pembayaran" menuju `/checkout`.
2. **Navigasi Header yang Konsisten**:
   - Di `apps/components/site-header.tsx`, tombol navigasi untuk pengguna yang sudah login diarahkan ke `/account` ("Akun Saya") agar konsumen tidak diarahkan ke panel admin.

---

## 4. Kriteria Penerimaan (Acceptance Criteria)

1. Mengakses `http://localhost:3001/keranjang` berhasil memuat halaman keranjang tanpa error HTTP 404.
2. Pengguna dapat menambah, mengurangi, dan menghapus item keranjang langsung dari halaman `/keranjang`.
3. Tombol "Lanjut ke Pembayaran" mengarahkan pengguna ke `/checkout` dengan item yang sesuai.
4. Seluruh unit tests dan typecheck lulus tanpa error (`npm run test` & `npm run typecheck`).
