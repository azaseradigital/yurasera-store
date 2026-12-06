# E2E Spec: Laporan Penjualan dan Omzet Admin (TASK-010)

## Ringkasan
Memverifikasi fungsionalitas ringkasan omzet dan laporan analitik performa penjualan toko Yura Sera di `/admin/laporan`: kartu omzet harian, mingguan, bulanan, metrik volume transaksi terverifikasi lunas, peringkat buah terlaris, dan riwayat transaksi lunas terbaru.

## Prasyarat
- Aplikasi berjalan di `http://localhost:3000`
- Backend Convex berjalan di `http://127.0.0.1:3210`
- Sesi admin telah aktif (login di `/login`)
- Terdapat minimal 1 transaksi berstatus LUNAS di database

---

## Skenario 1: Verifikasi Akurasi Kartu Omzet Terverifikasi Lunas

### Langkah
1. Buka `http://localhost:3000/admin/laporan`
2. Verifikasi 4 kartu omzet tampil di layar:
   - "Omzet Hari Ini" (24 jam terakhir)
   - "Omzet 7 Hari Terakhir" (mingguan)
   - "Omzet 30 Hari Terakhir" (bulanan)
   - "Total Seluruh Omzet" (semua pesanan lunas)
3. Verifikasi nominal omzet disajikan dalam format mata uang Rupiah (`Rp ...`)
4. Verifikasi kartu "Transaksi Lunas Terverifikasi" dan "Rata-rata Nilai Belanja (AOV)" tampil

### Kriteria Keberhasilan
- [ ] Kartu ringkasan omzet menghitung akumulasi secara tepat hanya dari pesanan yang berstatus lunas
- [ ] Format angka mata uang Rupiah tersaji konsisten

---

## Skenario 2: Peringkat Buah Terlaris

### Langkah
1. Di halaman `/admin/laporan`, periksa tabel "Peringkat Buah Terlaris"
2. Verifikasi kolom tabel: Nomor Peringkat, Nama Buah, Volume Terjual (kuantitas + satuan), Nilai Penjualan
3. Verifikasi buah dengan kuantitas terjual terbanyak berada pada peringkat #1
4. Verifikasi peringkat #1 memiliki lencana khusus

### Kriteria Keberhasilan
- [ ] Data buah terlaris teragregasi per nama buah dan satuan yang sesuai
- [ ] Pengurutan tabel menurun berdasarkan volume kuantitas penjualan

---

## Skenario 3: Riwayat Transaksi Lunas Terbaru & Tombol Segarkan Data

### Langkah
1. Periksa bagian "Transaksi Lunas Terbaru" di sebelah kanan tabel buah terlaris
2. Verifikasi setiap transaksi menampilkan: Nomor Pesanan, Nama Pembeli, Waktu Pemesanan, Total Tagihan, dan Badge Metode Pembayaran
3. Klik tombol "Segarkan Data" di bagian atas halaman
4. Verifikasi data terbarui dengan timestamp terkini

### Kriteria Keberhasilan
- [ ] Daftar transaksi lunas terbaru menampilkan detail yang valid
- [ ] Tombol segarkan data berfungsi tanpa error

---

## Skenario 4: Ringkasan Metrik di Beranda Dashboard Admin

### Langkah
1. Buka `http://localhost:3000/admin`
2. Verifikasi kartu "Omzet Hari Ini" tampil di bagian atas dashboard beranda
3. Verifikasi nominal omzet hari ini di beranda sinkron dengan kartu omzet hari ini di `/admin/laporan`
4. Klik tombol "Lihat Rekapitulasi" pada kartu modul "Laporan Penjualan"
5. Verifikasi peramban berpindah ke `http://localhost:3000/admin/laporan`

### Kriteria Keberhasilan
- [ ] Metrik omzet tersinkronisasi di seluruh panel kendali admin
- [ ] Navigasi antar modul admin berjalan lancar

---

## Klasifikasi E2E
**Direkomendasikan** — Spec siap dieksekusi via `/e2e-tester` pada pengujian laporan keuangan toko.
