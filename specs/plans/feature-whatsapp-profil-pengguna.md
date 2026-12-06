# Rencana Fitur: Penambahan Kolom Nomor WhatsApp pada Profil Pengguna (CHG-001)

## 1. Identifikasi dan Klasifikasi

- **Workflow**: `feature` dengan panduan `convex` dan `ui-design`.
- **Backend Convex**:
  - Penambahan tabel `userProfiles` pada skema `apps/convex/schema.ts` untuk menyimpan nomor WhatsApp pengguna (`nomorWhatsapp`), email, dan timestamp pembaruan.
  - Penambahan mutasi publik `apps/convex/auth/public/mutations.ts` (`updateCurrentUserWhatsapp`) untuk memvalidasi dan memperbarui nomor WhatsApp pengguna yang terautentikasi.
  - Pembaruan query publik `apps/convex/auth/public/queries.ts` (`getCurrentUser` dan `getUserProfileByEmail`) untuk mengembalikan `nomorWhatsapp`.
  - Menjalankan `npx convex dev --once` untuk sinkronisasi schema dan fungsi backend.
- **Frontend UI/UX**:
  - Memperbarui halaman profil akun `apps/app/(main)/account/page.tsx` dengan baris kartu "Nomor WhatsApp" yang menampilkan:
    - Nomor WhatsApp terformat (misal: `0812-3456-7890`), status "Aktif", dan tombol uji chat WhatsApp (`https://wa.me/62...`).
    - Jika belum diisi: status "Belum ditambahkan" dengan tombol interaktif untuk menambah nomor WhatsApp.
  - Komponen formulir / dialog modal `apps/components/account-whatsapp-form.tsx` untuk input/edit nomor WhatsApp dengan validasi standar Indonesia (prefix `08`/`628`, panjang 10-15 digit).
  - Tampilan profil pengguna pada rincian admin dengan tombol direct chat WhatsApp.
- **Target Integrasi**: Next.js App Router, Convex reactive backend, shadcn/ui components (`Card`, `Button`, `Input`, `Dialog`, `Badge`), Lucide icons.

---

## 2. Deskripsi Masalah dan Desired Behavior

### Masalah
Saat ini, pelanggan yang mendaftar atau login melalui Google OAuth maupun email tidak memiliki kolom kontak nomor WhatsApp di profil akun mereka (`/account`). Meskipun pesanan menyimpan snapshot nomor WhatsApp saat checkout, data kontak akun pengguna tidak tersimpan di profil, sehingga pengguna tidak dapat melihat kontak terdaftar mereka, dan admin tidak dapat memverifikasi nomor kontak pengguna secara langsung di profil akun.

### Desired Behavior
1. **Entitas Profil Pengguna di Database**:
   - Skema Convex memiliki tabel `userProfiles` yang menautkan `email` dan `userId` dengan kolom `nomorWhatsapp` (opsional).
2. **Pengguna Melihat dan Mengubah Nomor WhatsApp**:
   - Halaman `/account` menyajikan kartu rincian informasi akun dengan kolom "Nomor WhatsApp" (ikon `MessageCircle` / `Phone`).
   - Jika nomor sudah ada: Menampilkan nomor dengan format rapi dan tombol "Ubah".
   - Jika nomor belum ada: Menampilkan badge "Belum ditambahkan" dan tombol "Tambah Nomor WhatsApp".
   - Formulir validasi memastikan format nomor Indonesia yang valid (panjang 10-15 digit, diawali `08` atau `628`, auto-clean karakter spasi dan strip).
3. **Admin Melihat Nomor WhatsApp Pengguna**:
   - Admin dapat melihat kontak WhatsApp pengguna dan memiliki tombol pintasan untuk menghubungi langsung via `wa.me`.

---

## 3. Ruang Lingkup (Scope)

### In-Scope
- `apps/convex/schema.ts`: Penambahan tabel `userProfiles` dengan index `by_email` dan `by_userId`.
- `apps/convex/auth/public/mutations.ts`: Mutasi `updateCurrentUserWhatsapp`.
- `apps/convex/auth/public/queries.ts`: Penambahan field `nomorWhatsapp` pada `getCurrentUser` dan penambahan query `getUserProfileByEmail`.
- `apps/components/account-whatsapp-form.tsx`: Komponen dialog / inline form untuk tambah/edit nomor WhatsApp pengguna dengan validasi format Indonesia.
- `apps/app/(main)/account/page.tsx`: Penambahan baris "Nomor WhatsApp" pada kartu "Informasi Akun".
- `apps/tests/account-profile-view.test.ts`: Penambahan unit test untuk normalisasi nomor telepon, validasi nomor Indonesia, dan format tampilan.

### Out-of-Scope
- Tidak mengubah tabel `orders` (snapshot pesanan masa lalu tetap utuh).
- Tidak mewajibkan nomor WhatsApp saat login/signup awal (tetap fleksibel/opsional bagi pengguna baru).

---

## 4. UI Implementation Contract (Sesuai `ui-design`)

- **Warna & Ikon**:
  - Ikon: `MessageCircleIcon` atau `PhoneIcon` dari Lucide.
  - Warna: Latar hijau lembut `bg-emerald-100 text-emerald-700` untuk ikon identitas.
  - Tombol aksi: `Button` varian `outline` atau primer `bg-emerald-700 hover:bg-emerald-800 text-white`.
- **Zero Technical Leaks**:
  - Dilarang membocorkan kode teknis `SCR-USR-01`, `USR-FR-001`, `TASK-*`, dll. ke salinan antarmuka.

---

## 5. Rencana Pengujian & Validasi

1. **Backend Convex Validation**:
   - `npx convex dev --once` menghasilkan `Convex functions ready!`.
2. **Unit Tests**:
   - Pengujian normalisasi `08xxx`, `+628xxx`, `628xxx`, spasi, strip, penolakan nomor tidak valid (< 10 digit, > 15 digit, karakter non-angka).
   - `npm --prefix apps test` lolos semua tes.
3. **Pemeriksaan Kebocoran UI**:
   - `npm --prefix apps run test:ui-leak` lolos 0 kebocoran regex.
4. **Pemeriksaan Tipe & Build**:
   - `npm --prefix apps run typecheck` (`tsc --noEmit`).
   - `npm --prefix apps run build` (`next build`).
5. **E2E Handoff**:
   - Pembaruan spec E2E di `specs/e2e/account-profile-page.md`.
