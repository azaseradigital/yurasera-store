# Spesifikasi Validasi E2E: Redesain Beranda & Katalog Yura Sera (CHG-005)

## Target & Kebutuhan Sumber
- **Task ID**: `CHG-005`
- **Kebutuhan PRD Terkait**: `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `KAT-FR-005`, `KAT-FR-006`, `KAT-FR-007`, `KAT-AC-001`, `KAT-AC-002`, `KAT-AC-003`, `KAT-AC-005`
- **Panduan UI Layar**: `UI/screens/beranda-dan-katalog.md` (`SCR-KAT-01`), `UI/components/kartu-produk.md`
- **Visual Mockup Acuan**: `yura-sera-homepage.html` dan `logo_yurabuah.png`
- **Klasifikasi E2E**: `Required` (Halaman utama beranda toko dan entry point belanja konsumen)
- **Status E2E**: `Pending` (Siap dijalankan via `/e2e-tester`)

---

## Lingkungan & Prasyarat
- Server Next.js berjalan lokal pada `http://localhost:3000` (atau port 3001).
- Viewport pengujian: Mobile (375x667 dan 390x844) serta Desktop (1280x800).
- Akun konsumen untuk uji alur login/logout.

---

## Skenario Browser Terurut

### Skenario 1: Tampilan Beranda Mobile First & Elemen Visual Mockup
1. Buka browser dan arahkan ke `http://localhost:3000/`.
2. **Hasil yang Diharapkan**:
   - Header menampilkan logo resmi `logo_yurabuah.png`, nama "YURA SERA", dan slogan "Buah Segar, Hidup Lebih Sehat".
   - Pada layar mobile (< 620px), input pencarian tampil penuh di bawah brand secara rapi.
   - Subnavigasi kategori dapat digulir horizontal dengan mulus dan **tidak menampilkan label "Buah Impor"** (hanya "Semua Kategori", "Buah Lokal", "Buah Segar", "Buah Potong", "Paket Buah").
   - Hero banner berlatar gradasi alami menampilkan tajuk "Buah Segar, Pilihan Terbaik untuk Keluarga", tombol aksi keemasan "Belanja Sekarang →", dan badge "Segar Alami Berkualitas".
   - 4 kartu kategori visual tampil rapi (2 kolom di mobile, 4 kolom di desktop).
   - Grid produk unggulan tampil 2 kolom di ponsel dan 5 kolom di desktop layar lebar.
   - Banner promo kembar ("Promo Spesial" & "Pengiriman Praktis") tampil responsif.
   - 4 pilar keunggulan toko (Pilihan Buah Segar, Kualitas Diperhatikan, Pengiriman Praktis, Layanan Pelanggan) tampil berurutan.
   - Footer toko lengkap berlatar hijau hutan gelap (`#06472e`) memuat informasi kontak dan hak cipta.

### Skenario 2: Alur Login/Logout Tetap Berada di Beranda
1. Dalam kondisi tamu (*guest*), klik tombol "Masuk" di header toko.
2. Masukkan kredensial login akun atau lakukan autentikasi.
3. Setelah login berhasil:
   - **Hasil yang Diharapkan**: Browser tetap berada di halaman utama beranda toko (`/`), bukan berpindah paksa ke halaman lain.
   - Tampilan beranda sama persis dengan saat sebelum login (hero, katalog, promo tetap utuh).
   - Header toko kini menampilkan tombol "Akun Saya" yang mengarahkan ke `/account` untuk melihat data profil akun.
4. Buka `/account`, lalu klik tombol "Keluar dari Akun" (logout):
   - **Hasil yang Diharapkan**: Browser langsung dialihkan kembali ke beranda toko (`/`) dalam kondisi tamu dengan tombol "Masuk" di header.

### Skenario 3: Unggah Foto Buah Langsung dari HP / Komputer di Panel Admin
1. Buka halaman `/admin/produk` dengan akun admin.
2. Klik tombol "Tambah Buah Baru" untuk membuka modal formulir.
3. Periksa bidang foto buah:
   - Terdapat kontrol pemilihan file input bertuliskan "Foto Buah (Ambil dari HP / Komputer)".
   - Pilih satu file foto dari galeri ponsel atau direktori komputer.
4. **Hasil yang Diharapkan**:
   - Thumbnail pratinjau foto langsung muncul seketika di samping input.
   - Terdapat tombol hapus foto (ikon silang merah) jika admin ingin membatalkan/mengganti foto.
   - Saat formulir disimpan, data buah tersimpan dengan foto tersebut tanpa memerlukan tautan URL eksternal.

---

## Bukti Validasi (Evidence)
*(Diisi oleh `/e2e-tester` setelah menjalankan skenario browser)*
