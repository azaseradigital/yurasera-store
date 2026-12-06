# E2E Spec: Pelacakan Pesanan Publik (TASK-006)

## Ringkasan
Memverifikasi bahwa pelanggan dapat melacak status pesanan melalui nomor pesanan, melihat progress stepper yang akurat, dan menghubungi admin via WhatsApp.

## Prasyarat
- Aplikasi berjalan di `http://localhost:3000`
- Convex backend lokal berjalan di `http://127.0.0.1:3210`
- Terdapat minimal satu pesanan di database dengan nomor pesanan yang diketahui (dapat dibuat melalui alur checkout, atau melalui seeder Convex)

## Skenario 1: Form Pencarian Nomor Pesanan

### Langkah
1. Buka `http://localhost:3000/pesanan`
2. Verifikasi judul "Lacak Status Pesanan" tampil
3. Verifikasi kolom input dengan placeholder `YS-YYYYMMDD-XXXX` tampil
4. Klik tombol "Cari Status Pesanan" tanpa mengisi input
5. Verifikasi pesan error "Nomor pesanan tidak boleh kosong" tampil
6. Isi input dengan format tidak valid: `INVALID-123`
7. Verifikasi pesan error format tampil: "Format nomor pesanan tidak valid"
8. Isi input dengan format valid yang tidak ada di DB: `YS-20261001-0000`
9. Klik "Cari Status Pesanan"
10. Verifikasi redirect ke `/pesanan/YS-20261001-0000`
11. Verifikasi tampilan "Pesanan Tidak Ditemukan" dengan nomor pesanan yang dicari

### Kriteria Keberhasilan
- [ ] Form tampil dengan benar
- [ ] Validasi format berjalan sebelum redirect
- [ ] Halaman "tidak ditemukan" tampil saat pesanan tidak ada di DB

---

## Skenario 2: Tampilan Detail Pesanan dengan Progress Stepper

### Langkah
1. Buat pesanan baru melalui alur checkout (atau gunakan nomor pesanan yang sudah ada)
2. Buka `http://localhost:3000/pesanan/{NOMOR_PESANAN}`
3. Verifikasi header menampilkan nomor pesanan dalam format `YS-YYYYMMDD-XXXX`
4. Verifikasi tanggal pemesanan tampil
5. Verifikasi badge status pembayaran "Belum Dikonfirmasi" (oranye) tampil
6. Verifikasi progress stepper menampilkan 4 tahap:
   - "Menunggu Konfirmasi" — aktif/terkini (label "Saat Ini" tampil)
   - "Sedang Diproses" — pending (abu-abu)
   - "Sedang Dikirim" — pending (abu-abu)
   - "Selesai Diterima" — pending (abu-abu)
7. Verifikasi daftar item buah tampil dengan nama, kuantitas, satuan, dan subtotal
8. Verifikasi informasi penerima: nama, nomor WhatsApp, alamat pengiriman
9. Verifikasi total pembayaran tampil dalam format Rupiah
10. Verifikasi ongkos kirim menampilkan "Dikonfirmasi via WhatsApp"

### Kriteria Keberhasilan
- [ ] Detail pesanan lengkap tampil
- [ ] Stepper menunjukkan tahap "Menunggu Konfirmasi" sebagai tahap aktif saat ini
- [ ] Badge pembayaran "Belum Dikonfirmasi" berwarna oranye

---

## Skenario 3: Tombol WhatsApp Konfirmasi Pesanan

### Langkah
1. Di halaman detail pesanan, scroll ke bawah
2. Verifikasi tombol "Hubungi Admin via WhatsApp untuk Konfirmasi Pesanan" tampil
3. Periksa atribut `href` tombol WhatsApp:
   - URL memulai dengan `https://wa.me/6281234567890?text=`
   - Parameter `text` mengandung nomor pesanan
   - Parameter `text` mengandung nama pelanggan
   - Parameter `text` mengandung total belanja dalam format Rupiah
   - Parameter `text` mengandung metode pembayaran

### Kriteria Keberhasilan
- [ ] Tombol WhatsApp tampil di bawah semua informasi
- [ ] URL WhatsApp mengandung semua informasi pesanan yang diperlukan
- [ ] Link terbuka di tab baru (`target="_blank"`)

---

## Skenario 4: Link dari Header Toko

### Langkah
1. Buka `http://localhost:3000`
2. Di header toko, klik link "Lacak Pesanan" (hanya tampil di layar `sm` ke atas)
3. Verifikasi redirect ke `/pesanan`
4. Verifikasi halaman pelacakan tampil dengan benar

### Kriteria Keberhasilan
- [ ] Link "Lacak Pesanan" tampil di header desktop
- [ ] Navigasi ke `/pesanan` berhasil

---

## Klasifikasi E2E
**Direkomendasikan** — Alur pelacakan pesanan adalah fitur kunci kepercayaan pelanggan. Spec ini siap dieksekusi via `/e2e-tester`.
