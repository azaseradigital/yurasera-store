# Rencana Fitur: Redesain Halaman Login dan Pendaftaran — Yura Sera (CHG-002)

## 1. Identifikasi dan Klasifikasi

- **Workflow**: `feature` dengan panduan `ui-design` dan `ui-review`.
- **Backend Convex / Auth**: Tidak ada perubahan skema database Convex; Better Auth client & server tetap digunakan untuk alur Google OAuth dan kredensial email/kata sandi.
- **Frontend UI/UX**: Ya, redesain total antarmuka halaman `/login` dan `/signup`, pembaruan komponen formulir autentikasi `AuthForm` dengan identitas visual merek Yura Sera, dukungan bahasa Indonesia baku, tombol Google resmi, kontrol intip kata sandi (*toggle password visibility*), penanganan error komunikatif, dan tautan kembali ke katalog toko buah.
- **Target Integrasi**: Next.js App Router, Tailwind CSS v4, shadcn/ui components (`Card`, `Button`, `Input`, `Label`, `Alert`), Lucide icons.

---

## 2. Deskripsi Masalah dan Desired Behavior

### Masalah pada Antarmuka Sebelumnya
1. **Bahasa Inggris**: Antarmuka masih sepenuhnya dalam bahasa Inggris (*"Sign in to Yura Sera"*, *"Continue with Google or sign in with your email and password."*, *"OR USE EMAIL"*, *"Sign in with email"*, *"New to Yura Sera? Create an account"*). Hal ini bertentangan dengan standar lokalisasi bahasa Indonesia (`id-ID`) platform Yura Sera.
2. **Tipografi & Estetika Generik**: Menggunakan font monospasi tanpa gaya khas merek, tidak ada badge/ikon visual identitas toko buah Yura Sera, sehingga terkesan seperti template mentah.
3. **Ketiadaan Navigasi Kembali ke Toko**: Pengguna yang tersesat atau belum ingin login tidak memiliki tautan kembali ke katalog buah segar (`/`), membuat mereka merasa terjebak di form.
4. **Keterbatasan Interaksi Mobile**: Tidak ada tombol untuk melihat/menyembunyikan teks kata sandi (*show/hide password*), yang sangat penting bagi pengguna ponsel untuk mencegah saltik saat login.
5. **Tombol Masuk Google Sederhana**: Tombol Google belum dilengkapi logo resmi SVG Google berwarna.

### Desired Behavior
1. **Identitas Merek Yura Sera**:
   - Header kartu menampilkan logo/badge toko buah beraksen hijau segar (`#15803D`) dan tipografi sans-serif modern (Inter).
   - Judul layar dalam bahasa Indonesia: "Masuk ke Yura Sera" (`/login`) dan "Daftar Akun Baru" (`/signup`).
   - Subjudul ramah: "Lanjutkan dengan Google atau masuk dengan email dan kata sandi Anda."
2. **Tombol Google Terpercaya**:
   - Menampilkan logo SVG warna resmi Google di samping teks "Lanjutkan dengan Google".
   - Indikator pemrosesan: "Menghubungkan ke Google…".
3. **Formulir Kredensial Nyaman & Aman**:
   - Label bahasa Indonesia: "Email" dan "Kata Sandi" (ditambah "Nama Lengkap" pada `/signup`).
   - Input kata sandi dilengkapi tombol intip/sembunyikan (*toggle Eye / EyeOff*).
   - Tombol utama berlatar hijau daun segar Yura Sera (`bg-emerald-700 hover:bg-emerald-800`), berstatus teks loading yang jelas ("Memproses masuk…" / "Mendaftarkan akun…").
4. **Navigasi Ramah**:
   - Tautan kembali ke beranda: "← Kembali ke Katalog Toko".
   - Tautan peralihan akun: "Belum punya akun? Buat akun sekarang" ↔ "Sudah punya akun? Masuk sekarang".
5. **Pesan Kesalahan Bahasa Indonesia**:
   - Seluruh validasi lokal dan pesan kesalahan verifikasi disajikan dalam bahasa Indonesia yang manusiawi, bebas kode status teknis internal.

---

## 3. Ruang Lingkup (Scope)

### In-Scope
- `apps/components/auth-form.tsx`:
  - Menambahkan dukungan lokalisasi bahasa Indonesia.
  - Menambahkan kontrol intip kata sandi (`showPassword` state) dengan ikon Lucide `Eye` dan `EyeOff`.
  - Menambahkan logo resmi SVG Google pada tombol OAuth.
  - Memperbarui tombol aksi utama dengan tema warna hijau daun Yura Sera dan spinner loading.
  - Memperbarui pesan error agar informatif dan berbahasa Indonesia.
- `apps/app/login/page.tsx`:
  - Merapikan struktur halaman, latar belakang `bg-[#F8FAF7]`, kartu form ber-radius modern (`rounded-2xl`).
  - Menambahkan identitas toko Yura Sera (badge daun/buah) dan tipografi Inter.
  - Menambahkan tautan "← Kembali ke Beranda Toko".
- `apps/app/signup/page.tsx`:
  - Menyelaraskan tampilan halaman pendaftaran dengan standar visual yang sama.
- `apps/tests/auth-form-view.test.ts`:
  - Unit test untuk validasi form, helper pesan error bahasa Indonesia, dan logika toggle kata sandi.

### Out-of-Scope
- Tidak mengubah skema data backend Convex atau konfigurasi server auth `apps/convex/auth.ts`.
- Tidak mengubah rute redirect `/account`.

---

## 4. UI Implementation Contract (Sesuai `ui-design`)

- **Warna & Semantik**:
  - Latar Halaman: `#F8FAF7` (token `color-background`)
  - Kartu Form: `#FFFFFF` (token `color-surface`) dengan border halus `border-border/60` dan bayangan lembut `shadow-sm`
  - Aksi Primer: Hijau Daun `#15803D` (`bg-emerald-700 hover:bg-emerald-800 text-white`)
  - Tombol Google: `variant="outline"` dengan batas netral
  - Status Kesalahan: Latar merah muda lembut `bg-destructive/10 text-destructive`
- **Tipografi**:
  - Font keluarga: `Inter, sans-serif`
  - Judul: 20px - 22px, Semi-Bold / Bold
  - Subjudul & Body: 14px, abu-abu netral `#4B5563`
- **Zero Technical Leaks**:
  - Dilarang keras menampilkan kode teknis (`SCR-*`, `AUTH-FR-*`, `TASK-*`, dll.) pada teks antarmuka.

---

## 5. Rencana Pengujian & Validasi

1. **Unit Tests**:
   - `apps/tests/auth-form-view.test.ts` untuk memverifikasi logika validasi input, format nomor/email, dan pesan kesalahan lokalisasi.
2. **Pemeriksaan Kebocoran UI**:
   - Jalankan `npm run test:ui-leak` untuk memastikan 0 kebocoran regex spesifikasi teknis.
3. **Pemeriksaan Tipe & Build**:
   - `npm run typecheck` (`tsc --noEmit`).
   - `npm run build` (`next build`) memastikan halaman `/login` dan `/signup` berhasil dikompilasi.
4. **E2E Handoff**:
   - Siapkan dokumen spesifikasi E2E di `specs/e2e/chg-002-halaman-login.md`.
