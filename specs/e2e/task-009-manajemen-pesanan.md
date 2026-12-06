# E2E Spec: Manajemen Pesanan dan Status Pembayaran Admin (TASK-009)

## Ringkasan
Memverifikasi fungsionalitas pengelolaan pesanan pelanggan oleh admin di `/admin/pesanan`: melihat kartu ringkasan pesanan mendesak, filter status pesanan & pembayaran, tombol tautan WhatsApp langsung ke pembeli, pembaruan tahapan pengiriman, modal rincian alamat & item buah, serta konfirmasi status pembayaran (Lunas).

## Prasyarat
- Aplikasi berjalan di `http://localhost:3000`
- Backend Convex berjalan di `http://127.0.0.1:3210`
- Sesi admin telah aktif (login di `/login`)
- Terdapat minimal 1 pesanan di database

---

## Skenario 1: Ringkasan Pesanan Mendesak & Filter Status

### Langkah
1. Buka `http://localhost:3000/admin/pesanan`
2. Verifikasi kartu ringkasan "Perlu Konfirmasi" menampilkan jumlah pesanan berstatus `Menunggu Konfirmasi`
3. Klik tombol filter status "Menunggu Konfirmasi"
4. Verifikasi hanya pesanan berstatus "Menunggu Konfirmasi" yang tampil di tabel
5. Klik tombol sub-filter status bayar "Belum Dikonfirmasi"
6. Verifikasi hanya pesanan yang belum dikonfirmasi pembayarannya yang tampil
7. Coba gunakan input pencarian dengan memasukkan nomor pesanan tertentu
8. Verifikasi tabel memfilter baris pesanan sesuai nomor yang dicari

### Kriteria Keberhasilan
- [ ] Kartu ringkasan menghitung jumlah pesanan mendesak secara akurat
- [ ] Filter status pesanan, status pembayaran, dan pencarian berfungsi dengan benar

---

## Skenario 2: Tombol Cepat WhatsApp ke Pembeli

### Langkah
1. Temukan satu baris pesanan pada tabel
2. Verifikasi terdapat ikon WhatsApp hijau di sebelah nama pembeli
3. Periksa tautan atribut `href` tombol WhatsApp tersebut:
   - Mengarah ke `https://wa.me/{nomorPelangganClean}?text=...`
   - Nomor telepon dalam format internasional (awalan 62)
   - Parameter pesan memuat nomor pesanan, total belanja, dan alamat pembeli
4. Verifikasi tautan dibuka di tab baru (`target="_blank"`)

### Kriteria Keberhasilan
- [ ] Tautan WhatsApp mengarah langsung ke nomor kontak pembeli yang valid
- [ ] Teks pesan memuat nomor pesanan dan rincian konfirmasi

---

## Skenario 3: Pembaruan Tahapan Pesanan & Konfirmasi Pembayaran

### Langkah
1. Pada salah satu pesanan di tabel, ubah dropdown tahapan pesanan dari "Menunggu Konfirmasi" menjadi "Diproses (Kemas)"
2. Verifikasi nilai dropdown terbarui
3. Buka halaman pelacakan publik pesanan tersebut di `http://localhost:3000/pesanan/{NOMOR_PESANAN}`
4. Verifikasi progress stepper di halaman pelanggan kini menunjukkan tahap "Sedang Diproses" sebagai tahap aktif saat ini
5. Kembali ke `http://localhost:3000/admin/pesanan`, klik tombol "Rincian" pada baris pesanan
6. Verifikasi modal rincian terbuka menampilkan alamat pengiriman, catatan toko, dan daftar buah
7. Pada modal, ubah Status Pembayaran menjadi "Lunas"
8. Tutup modal rincian
9. Verifikasi badge status pembayaran di tabel berubah menjadi lencana hijau "Lunas"

### Kriteria Keberhasilan
- [ ] Perubahan tahapan pengiriman langsung tersinkronisasi ke halaman pelacakan pelanggan
- [ ] Konfirmasi pembayaran berhasil disimpan dan tercermin di tabel

---

## Skenario 4: Pembatalan Pesanan dan Restorasi Stok

### Langkah
1. Catat kuantitas stok salah satu produk sebelum pembatalan di `/admin/produk`
2. Pada `/admin/pesanan`, ubah status pesanan yang memuat produk tersebut menjadi "Dibatalkan"
3. Verifikasi status pembayaran otomatis menjadi "Dibatalkan"
4. Buka kembali halaman `/admin/produk`
5. Verifikasi stok produk yang dibatalkan telah bertambah kembali sesuai kuantitas pesanan yang dibatalkan

### Kriteria Keberhasilan
- [ ] Stok buah dikembalikan secara otomatis ke inventaris saat pesanan dibatalkan

---

## Klasifikasi E2E
**Direkomendasikan** — Spec siap dieksekusi via `/e2e-tester` pada pengujian pemenuhan pesanan (order fulfillment).
