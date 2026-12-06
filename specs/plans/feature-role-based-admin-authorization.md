# Rencana Implementasi: Pemisahan Peran Pengguna (Admin vs Konsumen)

## 1. Identifikasi dan Klasifikasi

- **Intent**: New Feature & Security Hardening (Role-Based Access Control)
- **Backend Convex**: Ya, memperbarui `apps/convex/convex.config.ts`, `apps/convex/auth/private/helpers.ts`, dan `apps/convex/auth/public/queries.ts`.
- **Frontend UI/UX**: Ya, memperbarui `apps/app/admin/layout.tsx` (server-side protection) dan `apps/app/(main)/account/page.tsx` (tampilan khusus konsumen vs admin).
- **Target Deployment**: Convex Development (`dev:oceanic-basilisk-720`) dan lokal runtime.
- **Konservasi Data**: Menjaga integritas data produk, pesanan, dan pengguna yang sudah ada.

---

## 2. Definisi Masalah & Desired Behavior

### Masalah Saat Ini
Saat ini, otorisasi admin di `apps/convex/auth/private/helpers.ts` (`requireAdmin`) dan di rute Next.js `apps/app/admin/layout.tsx` hanya memeriksa status login `isAuthenticated()`. Akibatnya, setiap orang atau konsumen yang mendaftar / login via Google maupun Email otomatis memperoleh akses penuh ke Panel Admin (`/admin`), mengelola produk, dan melihat laporan penjualan.

### Desired Behavior
1. **Pemisahan Peran Tegas**:
   - **Admin (Khusus yang Ditunjuk)**: Hanya akun dengan email yang terdaftar di konfigurasi `ADMIN_EMAILS` (misalnya email pemilik toko) yang dapat mengakses Panel Admin (`/admin`) serta menjalankan mutasi/query admin di backend.
   - **Konsumen (Default Pendaftar)**: Setiap pengguna lain yang mendaftar atau login otomatis berstatus sebagai `customer` (konsumen). Mereka dapat melihat profil mereka di `/account`, namun **tidak memiliki akses** ke `/admin`.
2. **Proteksi Backend & Frontend**:
   - Jika konsumen mencoba memanggil mutasi/query admin di Convex, backend melempar error: *"Akses ditolak: Akun Anda tidak memiliki hak akses admin"*.
   - Jika konsumen mencoba membuka URL `/admin`, rute server-side Next.js langsung mengalihkan pengguna ke `/account`.
   - Di halaman `/account`, tombol "Buka Panel Admin" hanya ditampilkan untuk pengguna Admin. Untuk konsumen, ditampilkan status akun pelanggan dan panduan pesanan.

---

## 3. Ruang Lingkup (Scope)

### In-Scope
- Mendaftarkan variabel lingkungan `ADMIN_EMAILS` di `apps/convex/convex.config.ts`.
- Menambahkan logika verifikasi email admin di `apps/convex/auth/private/helpers.ts`.
- Menyediakan query publik `getCurrentUserRole` di `apps/convex/auth/public/queries.ts`.
- Memperbarui proteksi rute `apps/app/admin/layout.tsx` agar memverifikasi role admin sebelum merender konten admin.
- Memperbarui `apps/app/(main)/account/page.tsx` untuk membedakan kartu profil Admin dan Konsumen.
- Menulis unit tests komprehensif di `apps/tests/admin-auth.test.ts` untuk memverifikasi pemisahan role admin vs customer.
- Validasi fungsi Convex via `npx convex dev --once` dan eksekusi test via `npm run test`.

### Out-of-Scope
- Tidak mengubah skema tabel produk atau pesanan.
- Tidak menghapus akun yang sudah terdaftar.
- Tidak mengubah alur guest checkout belanja di katalog toko.

---

## 4. Rincian Implementasi Bertahap

### Tahap 1: Konfigurasi Backend Convex
- Di `apps/convex/convex.config.ts`, deklarasikan `ADMIN_EMAILS: v.optional(v.string())`.
- Di `apps/convex/auth/private/helpers.ts`:
  - Buat fungsi pembantu `isAuthorizedAdminEmail(email: string | undefined): boolean`.
  - Fungsi ini memeriksa apakah email pengguna cocok (case-insensitive) dengan daftar email di `ADMIN_EMAILS` (dipisahkan koma). Jika `ADMIN_EMAILS` belum diset, untuk mencegah celah keamanan, hanya fallback ke email default terkonfigurasi.
  - Perbarui `requireAdmin` untuk memeriksa identitas pengguna dan memvalidasi emailnya melalui `isAuthorizedAdminEmail`.
- Di `apps/convex/auth/public/queries.ts`:
  - Buat query `getCurrentUserRole` yang mengembalikan `{ isAuthenticated: boolean, role: "admin" | "customer", email?: string, name?: string }`.

### Tahap 2: Proteksi Halaman Admin & Halaman Akun Frontend
- Di `apps/app/admin/layout.tsx`:
  - Periksa token sesi pengguna dan pastikan pengguna memiliki peran admin sebelum mengizinkan render rute `/admin`.
  - Jika bukan admin, alihkan ke `/account`.
- Di `apps/app/(main)/account/page.tsx`:
  - Ambil role pengguna saat ini.
  - Jika pengguna adalah Admin: tampilkan badge "Akun Pengelola Toko (Admin)" dan tombol "Buka Panel Admin".
  - Jika pengguna adalah Konsumen: tampilkan badge "Akun Konsumen", informasi sambutan belanja buah, dan tautan belanja kembali ke katalog produk.

### Tahap 3: Pengujian & Validasi
- Perbarui unit test di `apps/tests/admin-auth.test.ts` untuk menguji:
  - Email yang terdaftar di `ADMIN_EMAILS` berhasil lolos sebagai Admin.
  - Email lain yang valid tetapi tidak terdaftar di `ADMIN_EMAILS` ditolak dari akses admin dan dialihkan ke `/account`.
  - Konsumen tidak dapat mengakses mutasi/query admin.
- Jalankan `npm run test`.
- Jalankan `npx convex dev --once`.

---

## 5. Kriteria Penerimaan (Acceptance Criteria)

1. Pengguna dengan email di luar daftar admin ditolak saat mencoba membuka `/admin` atau memanggil query/mutasi admin.
2. Pengguna admin resmi dapat mengakses seluruh menu manajemen di `/admin`.
3. Di halaman `/account`, konsumen melihat status sebagai Konsumen tanpa akses ke tombol panel admin.
4. Seluruh 37+ unit test lulus (`npm run test`).
5. `npx convex dev --once` berhasil dengan laporan `Convex functions ready!`.
