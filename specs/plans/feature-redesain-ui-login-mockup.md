# Rencana Implementasi: Redesain UI Halaman Login Berbasis Mockup Visual Yura Sera

## 1. Definisi Masalah & Perilaku yang Diharapkan
- **Masalah**: Halaman login sebelumnya menggunakan antarmuka standar kartu terpusat di tengah layar (`Card` shadcn biasa). Pengguna meminta penggantian desain antarmuka halaman login selaras dengan visual mockup toko di `Redesain Login Yura Sera.html`.
- **Perilaku yang Diharapkan**:
  - Halaman login (`/login`) menggunakan tata letak split-tone mobile-first (maksimal lebar 440px):
    1. **Hero Header Atas** (`bg-[#17603B]`, hijau tua khas Yura Sera):
       - Tautan kembali ke toko: panah kiri + teks "Katalog toko" (teks putih, tautan ke `/`).
       - Eyebrow merek: "Yura Sera" (warna `#C5E063`, font-bold 15px).
       - Judul headline: "Masuk dan lanjut belanja" (teks putih 32px font-extrabold line-height 1.15).
       - Subjudul: "Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun." (warna `#D9EEDD`, 15px).
       - Elemen dekoratif aksen buah organik/geometris:
         - Lingkaran oranye sitrus `#F2A33A` (diameter 170px, posisi `right: -50px; top: 70px;`).
         - Lingkaran limau segar `#C5E063` (diameter 74px, posisi `right: 80px; top: 170px;`).
    2. **Lembar Formulir Bawah (Sheet)** (`bg-[#FFFDF8]`, `rounded-t-[28px]`, padding `32px 28px`):
       - Bidang input Email: label "Email" (`#1B2A21`, 14px bold), tinggi input 52px, border `1.5px solid #7D8E83`, radius 14px, placeholder `nama@email.com`.
       - Bidang input Kata Sandi: label "Kata sandi" (`#1B2A21`, 14px bold), tinggi input 52px, border `1.5px solid #7D8E83`, radius 14px, placeholder `Kata sandi Anda`, toggle intip kata sandi di sisi dalam kanan (52px x 52px, ikon mata `#4A5A50`).
       - Tombol aksi utama: label "Masuk", tinggi 54px, radius 14px, latar `#17603B`, teks putih tebal (16px font-bold).
       - Pemisah antar metode: garis `#D5DDD7` dengan label tengah "atau" (`#4A5A50`, 14px font-semibold).
       - Tombol Google: label "Masuk dengan Google", tinggi 52px, radius 14px, border `1.5px solid #B8C4BB`, latar putih, teks `#1B2A21` semi-bold (16px), dengan logo resmi Google 4 warna.
       - Tautan pendaftaran: "Belum punya akun? " (`#3C4B41`) + "Daftar gratis" (`#17603B`, font-bold, link ke `/signup`).

## 2. Ruang Lingkup
- **Dalam Lingkup (In-Scope)**:
  - Redesain antarmuka halaman `/login` di `apps/app/login/page.tsx`.
  - Penyesuaian komponen `apps/components/auth-form.tsx` untuk mendukung tampilan varian mockup (atau penyesuaian styling formulir yang rapi dan konsisten dengan tata letak sheet).
  - Penyesuaian unit tests di `apps/tests/auth-form-view.test.ts`.
  - Pemindaian kebocoran kode teknis UI (Zero UI leaks).
  - Penyiapan spesifikasi E2E di `specs/e2e/chg-004-redesain-ui-login.md`.
- **Luar Lingkup (Out-of-Scope)**:
  - Perubahan logika autentikasi Convex atau provider auth Better-Auth.
  - Perubahan halaman `/signup` selain memastikan tautan rujukan timbal-balik berfungsi normal.

## 3. File yang Terkait
- `apps/app/login/page.tsx`: Halaman utama login dengan pembungkus hero banner dan sheet.
- `apps/components/auth-form.tsx`: Komponen formulir yang menerima parameter varian atau styling input 52px, tombol masuk 54px, pembatas "atau", dan tombol Google 52px.
- `apps/tests/auth-form-view.test.ts`: Unit test untuk validasi form dan pesan error.
- `.planora/EXECUTION/TODO.md`: Pembaruan status `CHG-004`.
- `specs/e2e/chg-004-redesain-ui-login.md`: Spesifikasi E2E handoff.

## 4. Kebutuhan Implementasi Terurut
1. Perbarui `apps/components/auth-form.tsx`:
   - Dukung mode styling mockup (atau properti varian / kelas yang selaras) sehingga pada halaman login:
     - Input email berukuran tinggi 52px dengan border `border-[#7D8E83]` dan radius `rounded-[14px]`.
     - Input kata sandi berukuran tinggi 52px dengan border `border-[#7D8E83]`, radius `rounded-[14px]`, dan tombol eye toggle di kanan.
     - Tombol masuk utama berukuran tinggi 54px dengan latar `bg-[#17603B]`, `rounded-[14px]`, teks putih bold "Masuk".
     - Pembatas "atau" dengan garis `#D5DDD7`.
     - Tombol masuk Google berukuran tinggi 52px dengan border `border-[#B8C4BB]`, `rounded-[14px]`, background putih, label "Masuk dengan Google".
2. Perbarui `apps/app/login/page.tsx`:
   - Strukturkan container utama: latar belakang luar `#faf9f5` (atau nuansa lembut bersih), kartu utama berlebar maksimal 440px (`max-w-[440px] w-full min-h-[860px]` atau `min-h-svh`), berlatar `#17603B`, dengan bayangan lembut, `overflow-hidden`, dan posisi `relative`.
   - Tambahkan elemen dekoratif dua lingkaran buah (`#F2A33A` dan `#C5E063`).
   - Terapkan area hero atas: tautan kembali "Katalog toko", eyebrow "Yura Sera", headline "Masuk dan lanjut belanja", subjudul "Keranjang, alamat, dan riwayat pesanan Anda tersimpan di akun."
   - Terapkan lembar sheet bawah: `bg-[#FFFDF8]`, `rounded-t-[28px]`, padding `32px 28px`, membungkus `AuthForm`, dan footer pendaftaran "Belum punya akun? Daftar gratis".
3. Jalankan pengujian:
   - Unit tests: `npm --prefix apps test`
   - UI Leak prevention: pastikan 0 kebocoran regex kode teknis.
   - Type check & Build: `npx --prefix apps tsc --noEmit` dan `npm --prefix apps run build`.
4. Siapkan E2E spec di `specs/e2e/chg-004-redesain-ui-login.md`.

## 5. Kriteria Penerimaan Terukur
- `AUTH-AC-001` — Tampilan `/login` memuat hero hijau tua `#17603B`, 2 lingkaran buah (`#F2A33A` & `#C5E063`), eyebrow "Yura Sera", headline 32px "Masuk dan lanjut belanja", subjudul `#D9EEDD`, sheet krem `#FFFDF8` dengan sudut `rounded-t-[28px]`, input 52px, tombol masuk 54px, pembatas "atau", tombol Google "Masuk dengan Google", dan link footer "Daftar gratis".
- `AUTH-AC-002` — Input kata sandi dapat diintip dan disembunyikan menggunakan tombol toggle mata.
- `AUTH-AC-003` — Tautan "Katalog toko" mengarah ke `/` dan "Daftar gratis" mengarah ke `/signup`.
- Zero UI Leaks — Tidak ada teks teknis internal (`SCR-*`, `AUTH-FR-*`, `TASK-*`, dll.) yang muncul di UI.

## 6. Risiko & Pertimbangan Kompatibilitas
- *Responsivitas*: Di layar ponsel kecil (< 440px), kontainer harus 100% lebar layar (`w-full`) tanpa horizontal scroll overflow.
- *Aksesibilitas*: Kontras warna teks putih di atas `#17603B` memiliki rasio kontras > 7:1 (AAA). Tombol intip kata sandi dilengkapi `aria-label`.
- *Kompatibilitas*: Halaman tetap mendukung kondisi jika email/password auth dinonaktifkan atau Google auth dinonaktifkan via env flags.

## 7. E2E Assessment
- Klasifikasi: `Required` (alur autentikasi login pengguna dan visual checkout entry point).
- Handoff Spec: `specs/e2e/chg-004-redesain-ui-login.md`.
