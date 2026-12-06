# Layar: Halaman Masuk dan Autentikasi — Yura Sera

Spesifikasi antarmuka layar masuk (*Sign In / Login*) dan pendaftaran akun (*Sign Up*) pada toko buah online Yura Sera, yang selaras dengan identitas visual merek, berbahasa Indonesia, serta ramah pengguna di ponsel dan komputer.

## Metadata Layar

- **ID Layar**: `SCR-AUTH-01` (Halaman Masuk) dan `SCR-AUTH-02` (Halaman Pendaftaran)
- **Kebutuhan Terkait**: `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-FR-005`, `AUTH-AC-001`, `AUTH-AC-002`, `AUTH-AC-003`, `AUTH-AC-004`
- **Rute URL**: `/login` (dan `/signup`)

## Struktur Antarmuka

1. **Tata Letak dan Pembungkus Kanvas**:
   - Kontainer terpusat di layar dengan lebar maksimal mobile 440px (`max-w-[440px] w-full min-h-[860px]` atau `min-h-svh`), berlatar belakang warna dasar `#faf9f5` di layar desktop dan kartu utama berlatar hijau tua Yura Sera (`bg-[#17603B]`).
   - Kartu utama dilengkapi bayangan lembut (`shadow-[0_20px_40px_rgba(0,0,0,0.15)]`), pemotongan konten melimpah (`overflow-hidden`), dan posisi relatif untuk elemen dekoratif.

2. **Elemen Dekoratif Grafis Buah Segar**:
   - Lingkaran oranye sitrus (`#F2A33A`): diameter 170px, posisi absolut `right: -50px; top: 70px;`, opasitas 0.95, melambangkan buah jeruk segar.
   - Lingkaran limau segar (`#C5E063`): diameter 74px, posisi absolut `right: 80px; top: 170px;`, melambangkan aksen kesegaran buah.

3. **Area Hero Atas (Brand Header)**:
   - Padding area: `pt-8 px-7 pb-6` (`32px 28px 24px`), dengan indeks kedalaman z-index 1 di atas grafis dekoratif.
   - Tautan Navigasi Kembali: teks "Katalog toko" warna putih (`#FFFFFF`, 15px semi-bold) dengan ikon panah kiri (`ArrowLeft` 18px), tinggi interaksi minimal 44px, mengarahkan ke halaman beranda (`/`).
   - Eyebrow Merek: "Yura Sera" (warna `#C5E063`, ukuran 15px tebal/bold, pelonggaran karakter `tracking-[0.02em]`).
   - Judul Headline: "Masuk dan lanjut belanja" (warna `#FFFFFF`, ukuran 32px, bobot ekstra tebal/800, tinggi baris 1.15).
   - Keterangan Subjudul: "Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun." (warna `#D9EEDD`, ukuran 15px, tinggi baris 1.5, lebar maksimal 280px).

4. **Lembar Formulir Bawah (White Sheet Container)**:
   - Wadah formulir putih krem (`bg-[#FFFDF8]`), sudut melengkung atas 28px (`rounded-t-[28px]`), padding `32px 28px`, tata letak vertikal `flex flex-col gap-5`, mengisi sisa tinggi kontainer (`flex-1`).
   
5. **Bidang Isian Email**:
   - Label: "Email" (warna `#1B2A21`, ukuran 14px, tebal/700).
   - Input: placeholder "nama@email.com", tinggi 52px, border `1.5px solid #7D8E83`, radius sudut 14px (`rounded-[14px]`), padding horizontal 16px, ukuran font 16px, latar `#FFFFFF`.

6. **Bidang Isian Kata Sandi**:
   - Header Baris: Label "Kata sandi" (warna `#1B2A21`, 14px tebal/700).
   - Input: placeholder "Kata sandi Anda", tinggi 52px, border `1.5px solid #7D8E83`, radius sudut 14px (`rounded-[14px]`), padding kiri 16px dan padding kanan 56px untuk tombol intip.
   - Tombol Intip Kata Sandi: Tombol ikon mata (*Eye / EyeOff*) di sisi dalam kanan (lebar 52px, tinggi 52px), warna ikon `#4A5A50`, tanpa garis batas, dengan `aria-label="Tampilkan kata sandi"`.

7. **Tombol Masuk Utama**:
   - Label: "Masuk"
   - Desain: tinggi 54px, radius sudut 14px (`rounded-[14px]`), latar belakang hijau tua Yura Sera (`bg-[#17603B]`), teks putih tebal (16px, font-bold 700), transisi hover responsif, indikator loading ketika submit diproses.

8. **Pemisah Antar-Metode**:
   - Garis pemisah horizontal tipis warna `#D5DDD7` di kiri dan kanan dengan teks label tengah "atau" (warna `#4A5A50`, ukuran 14px semi-bold).

9. **Tombol Masuk dengan Google**:
   - Label: "Masuk dengan Google"
   - Desain: tinggi 52px, border `1.5px solid #B8C4BB`, radius sudut 14px (`rounded-[14px]`), latar putih (`#FFFFFF`), teks `#1B2A21` semi-bold (16px), dengan logo resmi Google 4 warna (SVG 20x20px) di sisi kiri teks.

10. **Tautan Navigasi Bawah (Footer)**:
    - Salinan: "Belum punya akun? " (warna `#3C4B41`, ukuran 15px) dengan tautan teks tebal "Daftar gratis" (warna `#17603B`, font-bold) yang mengarahkan pengguna ke `/signup`.
