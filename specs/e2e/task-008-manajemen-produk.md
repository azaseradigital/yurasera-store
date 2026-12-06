# E2E Spec: Manajemen Produk Admin (CRUD dan Stok) (TASK-008)

## Ringkasan
Memverifikasi fungsionalitas manajemen katalog buah oleh admin: penambahan buah baru dengan validasi, pembaruan data buah, quick update stok langsung dari baris tabel, soft-delete (arsip/aktifkan), dan indikator peringatan stok menipis.

## Prasyarat
- Aplikasi berjalan di `http://localhost:3000`
- Backend Convex berjalan di `http://127.0.0.1:3210`
- Sesi admin telah aktif (login di `/login`)

---

## Skenario 1: Penambahan Produk Buah Baru dan Validasi Form

### Langkah
1. Buka `http://localhost:3000/admin/produk`
2. Klik tombol "Tambah Buah Baru"
3. Verifikasi dialog modal formulir terbuka
4. Coba submit form dalam kondisi kosong
5. Verifikasi pesan validasi muncul: nama buah wajib diisi, harga harus > 0
6. Isi formulir dengan data uji valid:
   - Nama: `Jeruk Sunkist Navel Uji`
   - Kategori: `Buah Impor`
   - Harga: `45000`
   - Satuan: `kg`
   - Stok: `20`
   - Deskripsi: `Jeruk manis kaya vitamin C`
7. Klik "Tambahkan Buah"
8. Verifikasi dialog tertutup dan baris baru `Jeruk Sunkist Navel Uji` tampil pada tabel inventaris

### Kriteria Keberhasilan
- [ ] Validasi form mencegah input nama kosong dan harga tidak valid
- [ ] Produk baru berhasil disimpan dan muncul di tabel inventaris

---

## Skenario 2: Quick Update Stok Langsung dari Tabel

### Langkah
1. Temukan produk `Jeruk Sunkist Navel Uji` di tabel
2. Klik angka kuantitas stok pada kolom "Sisa Stok"
3. Verifikasi input angka inline dan tombol centang (simpan) & silang (batal) muncul
4. Ubah angka stok menjadi `3`
5. Klik ikon centang (Simpan)
6. Verifikasi kuantitas stok berubah menjadi `3 kg`
7. Verifikasi lencana peringatan warna oranye "Menipis" otomatis muncul karena stok < 5

### Kriteria Keberhasilan
- [ ] Angka stok terbarui tanpa reload halaman dan tanpa modal penuh
- [ ] Lencana "Menipis" muncul otomatis saat sisa stok di bawah 5

---

## Skenario 3: Pengubahan Rincian Produk (Modal Edit)

### Langkah
1. Klik tombol "Ubah" pada baris produk
2. Verifikasi modal formulir terbuka dengan data produk terisi
3. Ubah harga menjadi `48000`
4. Klik "Simpan Perubahan"
5. Verifikasi modal tertutup dan harga di tabel terbarui menjadi `Rp 48.000 / kg`

### Kriteria Keberhasilan
- [ ] Nilai form mencerminkan data produk yang sedang diedit
- [ ] Perubahan harga tersimpan dengan benar

---

## Skenario 4: Pengarsipan Produk (Soft Delete) dan Re-aktivasi

### Langkah
1. Klik tombol "Arsipkan" pada baris produk aktif
2. Verifikasi lencana status berubah dari "Aktif" menjadi "Diarsipkan" dan baris tampak pudar
3. Buka tab etalase pelanggan `http://localhost:3000`
4. Verifikasi produk yang diarsipkan tidak muncul di etalase publik pelanggan
5. Kembali ke `http://localhost:3000/admin/produk`
6. Klik tombol "Aktifkan" pada produk tersebut
7. Verifikasi lencana status kembali menjadi "Aktif"
8. Verifikasi produk kembali tampil di katalog pelanggan

### Kriteria Keberhasilan
- [ ] Soft-delete menonaktifkan visibilitas di etalase pelanggan tanpa menghapus baris di database
- [ ] Produk dapat diaktifkan kembali sewaktu-waktu

---

## Klasifikasi E2E
**Direkomendasikan** — Spec siap dieksekusi via `/e2e-tester` pada pengujian siklus inventaris.
