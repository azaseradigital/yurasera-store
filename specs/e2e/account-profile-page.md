# E2E Specification: Validasi Halaman Profil Pengguna dan Kolom WhatsApp (CHG-001)

- **Target**: Halaman Profil Akun (`/account`) & Manajemen Profil Pengguna
- **ID Tugas**: `CHG-001`
- **Fitur Sumber**: `PRD/fitur/profil-pengguna.md`
- **Kebutuhan Terkait**: `USR-FR-001`, `USR-FR-002`, `USR-FR-003`, `USR-AC-001`, `USR-AC-002`, `USR-AC-003`
- **Rekomendasi E2E**: `Recommended`
- **Status**: `Pending` (Handoff untuk `/e2e-tester`)
- **Environment**: Local Development (`http://localhost:3000` atau `http://localhost:3001`)
- **Prerequisites**: Akun pengguna terautentikasi (Konsumen dan Admin)

---

## Ordered Browser Scenarios

### Skenario 1: Verifikasi Tampilan Kolom WhatsApp pada Halaman Profil (/account)
1. Buka browser dan login sebagai pengguna konsumen.
2. Navigasikan ke `/account`.
3. Periksa kartu "Informasi Akun":
   - Terdapat kolom "Nomor WhatsApp" dengan ikon pesan/telepon.
   - Jika belum diisi, menampilkan teks "Belum ditambahkan" dan tombol "Tambah Nomor".
   - Jika sudah diisi, menampilkan nomor terformat (misal `0812-3456-7890`), tombol "Tes Chat" (tautan `wa.me`), dan tombol "Ubah".

### Skenario 2: Tambah dan Ubah Nomor WhatsApp melalui Modal Dialog
1. Pada kartu "Informasi Akun", klik tombol "Tambah Nomor" (atau "Ubah").
2. Pastikan modal dialog "Tambah/Ubah Nomor WhatsApp" terbuka dengan input nomor telepon dan deskripsi ramah.
3. Masukkan nomor yang tidak valid (misal `12345` atau `021123456`) dan klik "Simpan Nomor".
4. Verifikasi munculnya pesan error validasi dalam bahasa Indonesia: format harus diawali 08 atau 628 dengan panjang 10-15 digit.
5. Masukkan nomor yang valid (misal `081234567890`) dan klik "Simpan Nomor".
6. Verifikasi indikator loading "Menyimpan…", modal tertutup, dan notifikasi sukses muncul.
7. Verifikasi halaman profil kini menampilkan nomor yang telah diformat secara rapi: `0812-3456-7890`.

### Skenario 3: Verifikasi Tautan Chat WhatsApp (wa.me)
1. Pada kolom nomor WhatsApp yang sudah terisi, periksa tombol "Tes Chat".
2. Klik tombol "Tes Chat" dan pastikan membuka tautan `https://wa.me/6281234567890` di tab baru.

### Skenario 4: Verifikasi Hak Akses dan Panel Khusus Admin
1. Login sebagai akun admin resmi.
2. Arahkan ke `/account`.
3. Verifikasi lencana "Admin Toko" dan kartu "Panel Manajemen Toko" tetap dapat diakses dengan baik bersamaan dengan data profil lengkap.

### Skenario 5: Verifikasi Alur Keluar Akun (Logout Langsung ke Beranda Toko)
1. Dari halaman profil `/account`, klik tombol "Keluar dari Akun".
2. Verifikasi pengguna langsung dialihkan ke halaman Beranda (`/`) dalam kondisi belum login.
3. Periksa header toko: tombol "Masuk" kembali terlihat dan pengunjung dapat langsung menjelajah katalog buah segar serta bertransaksi sebagai tamu tanpa hambatan form login.

---

## Evidence

*(Akan diisi setelah validasi `/e2e-tester` dieksekusi)*

- Status Eksekusi: Pending
- Bukti Screenshot: -
- Catatan Pengujian: -
