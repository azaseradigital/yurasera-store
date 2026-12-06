# Rencana Perbaikan: Bug Google OAuth `CODE: account_not_linked`

## 1. Identifikasi dan Klasifikasi Masalah

- **Intent**: Bug Fix
- **Backend Convex**: Ya, memperbarui konfigurasi `accountLinking` pada `betterAuth` di `apps/convex/auth.ts`.
- **Frontend UI**: Tidak ada perubahan komponen visual utama (hanya memastikan integrasi autentikasi berjalan lancar).
- **Integrasi Pihak Ketiga**: Better Auth & Google OAuth.
- **Target Deployment**: Convex Development (`dev:oceanic-basilisk-720`) dan lokal runtime Next.js.

---

## 2. Definisi Masalah & Desired Behavior

### Gejala yang Teramati
Ketika pengguna mencoba masuk melalui Google OAuth ("Lanjutkan dengan Google"), browser menampilkan halaman error Better Auth:
```
ERROR
Something went wrong
CODE: account_not_linked
```

### Investigasi & Bukti Akar Masalah (Root Cause)
1. Di `apps/convex/auth.ts`, otentikasi email dan kata sandi dikonfigurasi dengan:
   ```ts
   emailAndPassword: {
     enabled: emailAndPasswordEnabled,
     requireEmailVerification: false,
   }
   ```
   Akibatnya, ketika pengguna mendaftar menggunakan email dan password, akun pengguna di database memiliki `emailVerified: false`.
2. Pada Better Auth (`oauth2/link-account.mjs`, baris 22-26):
   ```js
   const requireLocalEmailVerified = accountLinking?.requireLocalEmailVerified ?? true;
   if (!isTrustedProvider && !userInfo.emailVerified || requireLocalEmailVerified && !dbUser.user.emailVerified || ...) {
     return { error: "account not linked", data: null };
   }
   ```
   Secara default, parameter `requireLocalEmailVerified` bernilai `true`.
3. Ketika pengguna yang sama (atau email yang sama) mencoba masuk menggunakan Google OAuth, Better Auth mendeteksi email sudah terdaftar namun `dbUser.user.emailVerified === false`. Karena `requireLocalEmailVerified === true`, Better Auth menolak penautan otomatis akun Google ke akun lokal dan melempar error `account_not_linked`.

### Desired Behavior
1. Akun pengguna yang sebelumnya mendaftar melalui email/password dapat masuk menggunakan Google OAuth dengan alamat email yang sama secara mulus.
2. Better Auth secara aman menautkan identitas Google terverifikasi (`trustedProviders: ["google"]`) dengan menyetel `requireLocalEmailVerified: false` pada konfigurasi `accountLinking`.
3. Setelah masuk dengan Google, pengguna langsung diarahkan ke halaman akun `/account` tanpa hambatan.

---

## 3. Ruang Lingkup (Scope)

### In-Scope
- Menambahkan `requireLocalEmailVerified: false` pada blok konfigurasi `account.accountLinking` di `apps/convex/auth.ts`.
- Menjalankan `npx convex dev --once` dari direktori `apps/` untuk memvalidasi deploy fungsi backend Convex.
- Menjalankan typecheck (`npm run typecheck`) dan unit tests (`npm run test`).
- Memastikan server dev lokal di port 3001 tetap aktif dan siap melayani callback Google OAuth.

### Out-of-Scope
- Tidak mengubah skema tabel database di `schema.ts`.
- Tidak menghapus data produk atau pesanan.
- Tidak mengubah fungsionalitas Google Client ID atau Secret.

---

## 4. Rincian Implementasi

1. Edit [apps/convex/auth.ts](file:///d:/DATA/PROJEK/yura%20buah%20segar/apps/convex/auth.ts):
   ```ts
   account: {
     accountLinking: {
       enabled: true,
       trustedProviders: ["google"],
       requireLocalEmailVerified: false,
     },
   },
   ```
2. Jalankan validasi Convex:
   ```bash
   cd apps; npx convex dev --once
   ```
3. Jalankan pengujian unit & static checks:
   ```bash
   npm --prefix apps run test
   npm --prefix apps run typecheck
   ```

---

## 5. Kriteria Penerimaan (Acceptance Criteria)

1. Konfigurasi `requireLocalEmailVerified: false` terpasang di `apps/convex/auth.ts`.
2. `npx convex dev --once` melaporkan `Convex functions ready!`.
3. Seluruh unit tests dan typecheck lulus tanpa error.
4. Alur masuk Google OAuth tidak lagi menghasilkan error `account_not_linked` pada email yang cocok.
