# E2E Spec: Kelola Akses Admin dari Panel

## Ringkasan
Memverifikasi bahwa admin dapat melihat daftar pengguna terdaftar, memberikan akses admin kepada pengguna yang sudah pernah login, dan mencabut akses admin tambahan — tanpa mengubah email pemilik toko.

## Target dan Sumber
- Fitur: kelola admin dari dalam aplikasi (`/admin/pengguna`)
- Sumber: permintaan pengguna — "buatkan fitur kelola admin dari dalam aplikasi"
- Status: **Pending**

## Rekomendasi
**Required** — perubahan menyentuh otorisasi (pemberian/pencabutan akses panel) dan transisi state yang berkonsekuensi.

## Lingkungan
- Aplikasi Next.js berjalan lokal (atau deployment preview) yang terhubung ke deployment Convex pengujian.
- Google OAuth aktif untuk dua akun uji: satu email pemilik (`ADMIN_EMAILS`) dan satu email pelanggan biasa.

## Prasyarat
- Akun pemilik sudah login minimal sekali.
- Akun pelanggan sudah login minimal sekali (agar muncul di daftar pengguna).
- Tidak ada baris admin tambahan untuk email pelanggan pada awal pengujian.

## Skenario 1: Daftar pengguna dan peran
1. Login sebagai akun pemilik, buka `/admin/pengguna`.
2. Verifikasi halaman menampilkan judul "Kelola Akses Admin", pencarian, dan daftar pengguna terdaftar.
3. Verifikasi akun pemilik berlabel "Pemilik" tanpa tombol aksi.
4. Verifikasi akun pelanggan berlabel "Pelanggan" dengan tombol "Jadikan admin".
5. Verifikasi daftar juga memuat email pemilik yang belum pernah login (label "Pemilik", nama "Pemilik Toko").

### Kriteria Keberhasilan
- [ ] Daftar memuat akun Google yang pernah login beserta peran yang tepat.
- [ ] Akun pemilik tidak memiliki tombol jadikan/cabut admin.

## Skenario 2: Memberikan akses admin
1. Pada baris akun pelanggan, klik "Jadikan admin".
2. Verifikasi dialog konfirmasi menampilkan nama/email target.
3. Klik "Ya, jadikan admin".
4. Verifikasi muncul umpan balik sukses dan label baris berubah menjadi "Admin" dengan tombol "Cabut akses".
5. Logout, lalu login dengan akun pelanggan tersebut dan buka `/admin`.
6. Verifikasi panel pengelola terbuka (tidak dialihkan ke `/account`).

### Kriteria Keberhasilan
- [ ] Akses admin langsung berlaku untuk akun target setelah login.
- [ ] Admin baru dapat membuka `/admin/pengguna`, tetapi baris akunnya sendiri tidak menampilkan tombol cabut akses.

## Skenario 3: Mencabut akses admin
1. Login kembali sebagai akun pemilik, buka `/admin/pengguna`.
2. Klik "Cabut akses" pada baris akun yang baru diangkat.
3. Konfirmasi pada dialog.
4. Verifikasi label kembali menjadi "Pelanggan" dan umpan balik sukses tampil.
5. Login dengan akun tersebut dan buka `/admin`.
6. Verifikasi akses ditolak dan diarahkan ke `/account?error=unauthorized_admin`.

### Kriteria Keberhasilan
- [ ] Akses admin tercabut pada permintaan berikutnya.
- [ ] Pemilik toko tetap tidak memiliki tombol cabut akses.

## Skenario 4: Pencarian dan batas pengaman
1. Ketik sebagian nama atau email pada kolom pencarian; verifikasi daftar menyaring secara langsung.
2. Ketik kata yang tidak ada; verifikasi empty state "Tidak ada pengguna yang cocok dengan pencarian."
3. Sebagai admin tambahan (bukan pemilik), coba cabut akses akun sendiri — verifikasi tombol tidak tersedia dan server menolak bila dipaksa.

### Kriteria Keberhasilan
- [ ] Pencarian bekerja untuk nama dan email.
- [ ] Tidak ada jalur UI yang memungkinkan admin mencabut aksesnya sendiri atau mencabut pemilik.

## Bukti yang Diminta
- Tangkapan layar daftar pengguna dengan badge peran.
- Tangkapan layar dialog konfirmasi jadikan dan cabut admin.
- Tangkapan layar panel admin terbuka oleh admin baru dan penolakan setelah akses dicabut.

## Perintah Mulai
Dari `apps/`: `npm run dev` (Convex dev + Next.js) atau sesuai konfigurasi deployment yang sedang diuji.

## Catatan Eksekusi
Dijalankan terpisah lewat `/e2e-tester` setelah pemeriksaan statis dan unit test lulus.
