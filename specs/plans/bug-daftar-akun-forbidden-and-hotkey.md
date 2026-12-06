# Rencana Perbaikan: Bug Pendaftaran Akun (403 Forbidden & Theme Hotkey Error)

## 1. Identifikasi dan Klasifikasi Masalah

- **Intent**: Bug Fix
- **Backend Convex**: Ya, memperbarui konfigurasi `trustedOrigins` di `apps/convex/auth.ts`.
- **Frontend UI**: Ya, merapikan event handler shortcut tema di `apps/components/theme-provider.tsx`.
- **Integrasi Pihak Ketiga**: Tidak (menggunakan Better Auth & Convex yang sudah terpasang).
- **Target Deployment**: Hanya Convex Development (`dev:oceanic-basilisk-720`) dan lokal runtime. Tidak menyentuh production dan tidak menghapus data apapun.

---

## 2. Deskripsi Masalah

### Gejala yang Teramati
1. Ketika pengguna mengetik di form pendaftaran akun (`/signup`), muncul error di konsol:
   ```
   theme-provider.tsx:50 Uncaught TypeError: Cannot read properties of undefined (reading 'toLowerCase')
       at onKeyDown (theme-provider.tsx:50:21)
   ```
2. Ketika form disubmit dengan tombol "Daftar Akun" / "Create account", muncul error HTTP 403:
   ```
   api/auth/sign-up/email:1 Failed to load resource: the server responded with a status of 403 (Forbidden)
   ```
   Dan pendaftaran akun gagal dengan pesan kegagalan pembuatan akun.

---

## 3. Investigasi & Bukti Akar Masalah (Root Cause)

### Akar Masalah 1: `theme-provider.tsx` (Error Hotkey Tema)
- **File**: `apps/components/theme-provider.tsx`
- **Penyebab**:
  - `ThemeHotkey` mendengarkan event `keydown` global di `window`.
  - Pengecekan target input (`if (isTypingTarget(event.target)) return;`) diletakkan di baris 54, **setelah** baris 50 (`if (event.key.toLowerCase() !== "d")`). Akibatnya, setiap ketikan keyboard di input form selalu mengeksekusi baris 50 terlebih dahulu.
  - Pada browser saat autofill, keyboard virtual, atau event tertentu, properti `event.key` bisa bernilai `undefined`. Memanggil `.toLowerCase()` pada `undefined` memicu uncaught exception.

### Akar Masalah 2: HTTP 403 Forbidden pada `api/auth/sign-up/email`
- **File**: `apps/convex/auth.ts`
- **Penyebab**:
  - Di mesin lokal, port `3000` sedang dipakai oleh proses lain (PID 18508: project `yura buah`), sehingga server Next.js project ini berjalan di port `3001` (`http://localhost:3001`).
  - Browser mengakses aplikasi dari `http://localhost:3001` dan mengirim request sign-up dengan header `Origin: http://localhost:3001`.
  - `betterAuth` di `apps/convex/auth.ts` hanya dikonfigurasi dengan `baseURL: env.SITE_URL` (`http://localhost:3000`) tanpa parameter `trustedOrigins`.
  - Sistem keamanan CSRF / Origin Protection di Better Auth (`origin-check.mjs`) mencocokkan `Origin` request dengan daftar `trustedOrigins`. Karena `http://localhost:3001` tidak terdaftar, request ditolak dengan HTTP 403 Forbidden:
    `{"message":"Invalid origin","code":"INVALID_ORIGIN"}`.

---

## 4. Ruang Lingkup (Scope)

### In-Scope
- Memperbaiki urutan pengecekan dan validasi tipe `event.key` di `apps/components/theme-provider.tsx`.
- Menambahkan konfigurasi `trustedOrigins` di `apps/convex/auth.ts` agar mendukung origin dev lokal (`http://localhost:*`, `http://127.0.0.1:*`).
- Validasi fungsi Convex via `npx convex dev --once`.
- Verifikasi endpoint sign-up lokal dengan origin port 3001 dan port 3000.

### Out-of-Scope
- Tidak mengubah skema database (`schema.ts`).
- Tidak menghapus akun atau data database yang ada.
- Tidak menyentuh konfigurasi production.

---

## 5. Rencana Tugas Perbaikan (Dependency-Ordered)

1. **Task 1: Perbaiki `apps/components/theme-provider.tsx`**
   - Pindahkan `isTypingTarget(event.target)` ke bagian paling awal handler `onKeyDown`.
   - Tambahkan proteksi tipe: `if (!event.key || event.key.toLowerCase() !== "d") return;`.

2. **Task 2: Perbarui `trustedOrigins` di `apps/convex/auth.ts`**
   - Tambahkan opsi `trustedOrigins` pada konfigurasi `betterAuth`:
     ```ts
     trustedOrigins: [
       env.SITE_URL,
       "http://localhost:*",
       "http://127.0.0.1:*",
     ],
     ```
   - Jalankan `npx convex dev --once` untuk menyinkronkan fungsi ke deployment dev Convex.

3. **Task 3: Pengujian & Validasi**
   - Uji request POST sign-up via origin `http://localhost:3001` (harus berhasil status 200).
   - Uji event keydown input untuk memastikan tidak ada lagi error `toLowerCase` di konsol browser.
   - Jalankan `tsc --noEmit` dan `npm test` untuk memastikan tidak ada regresi.

---

## 6. Kriteria Keberhasilan (Acceptance Criteria)

- [ ] Mengetik di input form pendaftaran akun tidak lagi menimbulkan `TypeError: Cannot read properties of undefined (reading 'toLowerCase')`.
- [ ] Request pendaftaran akun dari `http://localhost:3001` tidak lagi di-block dengan 403 Forbidden (INVALID_ORIGIN).
- [ ] Pengguna dapat mendaftarkan akun baru dengan sukses.
- [ ] `npx convex dev --once` menghasilkan `Convex functions ready!`.
- [ ] Tidak ada data lama yang terhapus atau bermutasi di luar akun uji.
