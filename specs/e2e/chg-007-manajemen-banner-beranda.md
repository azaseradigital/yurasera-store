# E2E Specification: Fitur Manajemen Banner Hero Beranda di Dashboard Admin (CHG-007)

- **Target**: `CHG-007` (Fitur manajemen banner hero beranda mandiri di Dashboard Admin dan integrasi reaktif beranda)
- **Source Request**: Permintaan pengguna Opsi 2 (ganti foto homepage mandiri lewat Dashboard Admin)
- **Recommendation**: Recommended
- **Status**: Pending
- **Environment**: Local web application (`http://localhost:3000`)
- **Prerequisites**: Server lokal aktif via `npm --prefix apps run dev`, akun admin terdaftar

## Skenario Pengujian Browser

### Skenario 1: Navigasi Menu Banner Beranda di Panel Admin
1. Masuk sebagai admin dan buka URL `http://localhost:3000/admin`.
2. Klik tab navigasi **Banner Beranda** pada header admin atau kartu modul **Banner Beranda** di dashboard ringkasan.
3. Pastikan halaman terbuka di rute `/admin/banner` dengan judul "Pengaturan Banner Beranda".

### Skenario 2: Pratinjau Status Banner Saat Ini
1. Pada layar `/admin/banner`, periksa kartu "Simulasi Tampilan Beranda".
2. Pastikan gambar banner hero aktif ditampilkan di dalam mock hero section bersama badge artisanal "Segar Alami Berkualitas".
3. Periksa badge status (apakah "Banner Kustom Aktif" atau "Banner Bawaan Aktif").

### Skenario 3: Unggah Foto Baru dari File HP / Komputer
1. Klik input berkas pada kartu "Unggah Foto Banner Baru".
2. Pilih file gambar uji (format PNG, JPG, atau WebP).
3. Pastikan muncul pratinjau instan pada simulasi hero beranda dengan label "* Perubahan belum disimpan".
4. Klik tombol "Terapkan Banner ke Beranda".
5. Pastikan muncul notifikasi hijau sukses berbunyi "Foto banner hero beranda berhasil diperbarui dan telah aktif di halaman depan!".

### Skenario 4: Verifikasi Tampilan di Halaman Beranda Publik
1. Buka tab baru atau navigasi ke `http://localhost:3000/`.
2. Periksa bagian hero banner di bawah header.
3. Pastikan foto buah yang baru diunggah tampil di hero section dengan proporsi yang rapi dan responsif.

### Skenario 5: Pemulihan ke Foto Bawaan Standar Toko
1. Kembali ke `/admin/banner`.
2. Klik tombol "Gunakan Banner Bawaan Toko" pada kartu opsi reset.
3. Konfirmasi dialog konfirmasi.
4. Pastikan notifikasi sukses muncul dan status kembali ke "Banner Bawaan Aktif".

## Evidence

<!-- Diisi oleh pelaksana /e2e-tester saat skenario dijalankan -->
