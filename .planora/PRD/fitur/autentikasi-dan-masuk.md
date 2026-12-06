# Fitur: Autentikasi dan Halaman Masuk (Login)

Dokumen spesifikasi untuk antarmuka masuk (*sign in / login*) dan pendaftaran (*sign up*) pada toko buah online Yura Sera, yang selaras dengan identitas visual merek, berbahasa Indonesia, serta ramah pengguna di ponsel dan komputer.

## Tujuan

Memberikan pengalaman masuk dan pendaftaran yang profesional, hangat, terpercaya, dan mudah digunakan bagi pelanggan maupun staf toko buah Yura Sera, dengan menyediakan pilihan masuk via Google maupun email/kata sandi, navigasi kembali yang jelas ke katalog belanja, serta visual yang selaras dengan identitas hijau segar toko.

## User stories

- Sebagai pelanggan atau admin toko, saya ingin dapat masuk ke akun saya menggunakan akun Google atau email dan kata sandi dengan instruksi berbahasa Indonesia yang jelas agar saya dapat mengakses riwayat transaksi atau panel pengelolaan dengan cepat.
- Sebagai pengguna yang sedang berada di halaman login, saya ingin melihat logo dan identitas merek Yura Sera serta memiliki tautan kembali ke katalog belanja buah agar saya tidak merasa terisolasi atau terjebak jika hanya ingin melihat produk.
- Sebagai pengguna yang memasukkan kata sandi, saya ingin dapat menampilkan atau menyembunyikan karakter kata sandi (fitur intip kata sandi) agar saya yakin kata sandi yang saya ketikkan di layar ponsel sudah benar.
- Sebagai calon pelanggan baru, saya ingin dapat berpindah secara intuitif antara formulir masuk (`/login`) dan formulir pendaftaran akun (`/signup`) dengan konsistensi gaya visual yang seragam.

## Kebutuhan fungsional

- `AUTH-FR-001` — Sistem harus menyediakan antarmuka masuk (`/login`) berbasis visual mockup Yura Sera: header hero hijau tua (`#17603B`) dengan elemen dekoratif aksen buah oranye (`#F2A33A`) dan limau (`#C5E063`), tautan kembali "Katalog toko", eyebrow "Yura Sera", judul headline "Masuk dan lanjut belanja", subjudul penjelasan akun, serta kartu lembar bawah (*sheet*) warna krem putih (`#FFFDF8`) dengan sudut membulat atas 28px yang menampung formulir autentikasi. Seluruh salinan teks menggunakan bahasa Indonesia yang bersih dan komunikatif.
- `AUTH-FR-002` — Sistem harus menyediakan tombol autentikasi sekali klik "Masuk dengan Google" yang dilengkapi dengan ikon resmi Google serta indikator status saat koneksi sedang diproses.
- `AUTH-FR-003` — Sistem harus menyediakan formulir masuk berbasis email dan kata sandi yang dilengkapi dengan tombol sembunyikan/tampilkan kata sandi (*toggle password visibility*) serta validasi format secara langsung.
- `AUTH-FR-004` — Sistem harus menyediakan tautan navigasi kembali yang jelas menuju katalog atau beranda toko ("Katalog toko") serta tautan peralihan bolak-balik antara halaman Masuk dan Pendaftaran Akun ("Belum punya akun? Daftar gratis").
- `AUTH-FR-005` — Sistem harus menampilkan pesan kesalahan autentikasi dan validasi formulir dalam bahasa Indonesia yang ramah, jelas, dan tanpa menampilkan kode status teknis internal kepada pengguna akhir.
- `AUTH-FR-006` — Sistem harus mengarahkan pengguna langsung ke halaman Beranda Toko (`/`) dalam kondisi sesi berakhir (tamu) ketika pengguna melakukan aksi keluar dari akun (*logout / sign out*), sehingga pengguna dapat langsung melanjutkan belanja buah segar tanpa harus terhenti di halaman login.

## Kriteria penerimaan

- `AUTH-AC-001` — Halaman `/login` menampilkan tata letak split-tone selaras dengan visual mockup: hero atas berwarna hijau tua `#17603B` dengan dua lingkaran aksen buah (#F2A33A & #C5E063), tautan "Katalog toko" warna putih di kiri atas dengan ikon panah kembali, eyebrow "Yura Sera" berwarna limau segar (#C5E063), headline 32px tebal "Masuk dan lanjut belanja", subjudul "Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun.", kartu sheet bawah warna krem putih #FFFDF8 dengan rounded-t 28px, bidang input tinggi 52px dengan sudut lengkung 14px, tombol utama masuk "Masuk" berwarna hijau #17603B tinggi 54px, pembatas "atau", tombol Google "Masuk dengan Google" tinggi 52px dengan border #B8C4BB, dan footer "Belum punya akun? Daftar gratis".
- `AUTH-AC-002` — Bidang isian kata sandi menyediakan tombol ikon mata untuk melihat dan menyembunyikan teks kata sandi tanpa mereset input yang sudah diketikkan.
- `AUTH-AC-003` — Terdapat tautan navigasi "Katalog toko" yang mengarahkan pengguna ke halaman beranda (`/`), serta tautan "Belum punya akun? Daftar gratis" yang mengarahkan pengguna ke `/signup`.
- `AUTH-AC-004` — Bila proses autentikasi gagal (misal kredensial tidak cocok atau akun belum terdaftar), sistem menampilkan pesan kesalahan berbahasa Indonesia yang informatif (misal: "Kredensial tersebut tidak cocok. Periksa kembali email dan kata sandi Anda.") di dalam area formulir tanpa memuat ulang seluruh halaman.
- `AUTH-AC-005` — Ketika tombol "Keluar dari Akun" ditekan oleh pengguna, sesi autentikasi dihapus sepenuhnya dan browser langsung berpindah ke halaman utama (`/`), di mana header toko menampilkan status pengunjung publik dengan tombol "Masuk" dan keranjang belanja yang siap digunakan belanja langsung.

## Edge cases

1. **Pengguna Sudah Masuk (Tersesi) Mengakses `/login`**: Sistem secara otomatis mengarahkan pengguna ke halaman profil akun (`/account`) atau halaman dashboard admin jika pengguna memiliki hak akses pengelola.
2. **Koneksi OAuth Google Dibatalkan oleh Pengguna**: Tombol Google kembali ke status aktif tanpa pesan galat kritis yang membingungkan, pengguna dapat langsung mencoba kembali atau memilih masuk menggunakan email.
3. **Pengisian Email Tanpa Kata Sandi atau Kurang dari 8 Karakter**: Validasi sisi klien langsung memunculkan pesan peringatan berbahasa Indonesia sebelum permintaan dikirimkan ke server autentikasi.
4. **Pengguna Melakukan Logout dari Akun**: Pengguna tidak dialihkan ke rute `/login`, melainkan langsung menuju beranda toko (`/`) dengan state keranjang belanja lokal tetap terjaga agar alur guest shopping tidak terputus.
