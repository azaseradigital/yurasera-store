# Rencana Fitur: Penyelarasan Alur Pengalihan Pasca-Logout Langsung ke Beranda (CHG-003)

## 1. Identifikasi dan Klasifikasi

- **Workflow**: `feature` dengan panduan `ui-design`.
- **Backend Convex**: Tidak ada perubahan skema database atau fungsi backend Convex.
- **Frontend UI/UX**: Ya, menyelaraskan target pengalihan (*redirection*) setelah aksi keluar dari akun (*sign out / logout*) dari halaman `/login` ke halaman Beranda (`/`).
- **Target Integrasi**: Next.js App Router, Better Auth Client, komponen UI navigasi dan profil.

---

## 2. Deskripsi Masalah dan Desired Behavior

### Masalah
Sebelumnya, ketika pengguna menekan tombol "Keluar dari Akun" pada halaman akun (`/account`) atau header panel admin, aplikasi mengarahkan pengguna ke halaman login (`/login`).
Hal ini menimbulkan friksi bagi pengguna yang hanya ingin mengakhiri sesi namun tetap ingin berbelanja buah segar sebagai pengunjung/tamu (*guest checkout*). Pengguna merasa terpaksa masuk kembali atau harus mengklik tautan "Kembali ke Katalog" secara manual.

### Desired Behavior
1. **Pengalihan Langsung ke Beranda (`/`)**:
   - Ketika pengguna (baik pelanggan maupun admin) melakukan sign out, sesi dibersihkan oleh `authClient.signOut()`, kemudian browser langsung diarahkan ke halaman Beranda (`/`).
   - Halaman Beranda menampilkan header dengan status publik (tombol "Masuk" terlihat, badge keranjang tetap dapat diakses).
2. **Pengalaman Belanja Tanpa Akun yang Mulus**:
   - Pengguna dapat langsung menelusuri katalog buah segar, menambah produk ke keranjang belanja, dan melakukan pemesanan tanpa terhenti di form login.

---

## 3. Ruang Lingkup (Scope)

### In-Scope
- `apps/components/account-sign-out.tsx`: Mengubah pengalihan sukses dari `/login` ke `/`.
- `apps/components/admin-header.tsx`: Mengubah pengalihan logout admin dari `/login` ke `/`.
- `apps/components/nav-user.tsx`: Mengubah pengalihan logout menu sidebar dari `/login` ke `/`.
- `apps/tests/admin-auth.test.ts`: Menambahkan unit test logika penentuan rute pasca-logout.

### Out-of-Scope
- Tidak mengubah proteksi rute terproteksi (`/account` dan `/admin` tetap mengarahkan ke `/login` jika diakses tanpa sesi valid).

---

## 4. UI Implementation Contract (Sesuai `ui-design`)

- Tombol "Keluar dari Akun" tetap menggunakan label dan ikon yang sama (`LogOutIcon`), status loading *"Keluar..."*, dan feedback transisi yang halus.
- Zero Technical Leaks: Bebas kode teknis seperti `CHG-003`, `AUTH-FR-006`, dll. pada teks antarmuka.

---

## 5. Rencana Pengujian & Validasi

1. **Unit Tests**:
   - `apps/tests/admin-auth.test.ts`: Uji fungsi penentuan redirect pasca-logout yang mengembalikan rute `/`.
   - `npm --prefix apps test`: Seluruh unit test lolos.
2. **Pemeriksaan Kebocoran UI**:
   - `npm --prefix apps run test:ui-leak` lolos 0 kebocoran regex.
3. **Pemeriksaan Tipe & Build**:
   - `npm --prefix apps run typecheck` (`tsc --noEmit`).
   - `npm --prefix apps run build` (`next build`).
4. **E2E Handoff**:
   - Verifikasi melalui `specs/e2e/account-profile-page.md` Skenario 5.
