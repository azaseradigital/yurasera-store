# Spesifikasi Rencana: Penguatan Keamanan & Otorisasi Backend Convex (Security Hardening)

Dokumen rencana teknis untuk mengunci fungsi mutasi dan query sensitif pada backend Convex dengan pengamanan otorisasi admin (`requireAdmin`).

## 1. Masalah & Perilaku yang Diharapkan
- **Masalah**:
  - Fungsi mutasi produk (`createProduct`, `updateProduct`, `quickUpdateStock`, `toggleProductStatus`) di `apps/convex/products/public/mutations.ts` belum memvalidasi sesi pemanggil di level server backend Convex.
  - Fungsi mutasi pesanan admin (`updateOrderStatus`, `updatePaymentStatus`, `updateOngkosKirim`) di `apps/convex/orders/public/mutations.ts` belum memvalidasi sesi admin.
  - Fungsi query laporan dan pesanan admin (`listAdminOrders`, `getSalesReport`) di `apps/convex/orders/public/queries.ts` dapat diakses tanpa sesi admin, berpotensi mengekspos daftar transaksi dan data pelanggan jika API diakses langsung dari luar antarmuka Next.js.
- **Perilaku yang Diharapkan**:
  - Seluruh mutasi pengelolaan produk hanya dapat dieksekusi oleh sesi pengguna yang terautentikasi dan terdaftar di `ADMIN_EMAILS`.
  - Seluruh mutasi pembaruan pesanan admin (ubah status, status bayar, ongkos kirim) hanya dapat dieksekusi oleh admin resmi.
  - Query daftar pesanan admin (`listAdminOrders`) dan laporan omzet (`getSalesReport`) menolak akses dari pengguna anonim maupun akun konsumen umum.
  - Pemanggilan tanpa izin akan melempar error: `"Akses ditolak: Diperlukan sesi autentikasi admin"` atau `"Akses ditolak: Akun Anda tidak memiliki hak akses admin"`.

## 2. Ruang Lingkup (In-Scope & Out-of-Scope)
- **Dalam Lingkup**:
  - Menambahkan `await requireAdmin(ctx)` dari `../../auth/private/helpers` ke:
    - `apps/convex/products/public/mutations.ts` (`createProduct`, `updateProduct`, `quickUpdateStock`, `toggleProductStatus`).
    - `apps/convex/orders/public/mutations.ts` (`updateOrderStatus`, `updatePaymentStatus`, `updateOngkosKirim`).
    - `apps/convex/orders/public/queries.ts` (`listAdminOrders`, `getSalesReport`).
  - Menambahkan unit test otorisasi di `apps/tests/admin-auth.test.ts` untuk memastikan fungsi pengaman bekerja secara deterministik.
  - Menjalankan `npx convex dev --once` untuk memperbarui type definitions Convex.
  - Menjalankan seluruh pengujian (unit tests, UI leak test, typecheck, lint, build).
- **Luar Lingkup**:
  - `createOrder`: Tetap publik untuk mendukung alur belanja tanpa login (*guest checkout*).
  - `getOrderByNomor`: Tetap publik dengan parameter `nomorPesanan` unik untuk pelacakan mandiri oleh pembeli.
  - `listProducts`, `getProduct`, `searchProducts`: Tetap publik untuk penjelajahan katalog buah oleh semua pengunjung.

## 3. Berkas Terkait
- `apps/convex/products/public/mutations.ts`
- `apps/convex/orders/public/mutations.ts`
- `apps/convex/orders/public/queries.ts`
- `apps/convex/auth/private/helpers.ts`
- `apps/tests/admin-auth.test.ts`

## 4. Kebutuhan Implementasi Terurut
1. **Hardening Mutasi Produk**:
   - Impor `requireAdmin` di `apps/convex/products/public/mutations.ts`.
   - Tambahkan `await requireAdmin(ctx)` di baris awal setiap handler mutasi.
2. **Hardening Mutasi Pesanan Admin**:
   - Impor `requireAdmin` di `apps/convex/orders/public/mutations.ts`.
   - Tambahkan `await requireAdmin(ctx)` di baris awal `updateOrderStatus`, `updatePaymentStatus`, dan `updateOngkosKirim`.
3. **Hardening Query Pesanan & Omzet Admin**:
   - Impor `requireAdmin` di `apps/convex/orders/public/queries.ts`.
   - Tambahkan `await requireAdmin(ctx)` di baris awal `listAdminOrders` dan `getSalesReport`.
4. **Verifikasi & Validasi**:
   - Jalankan `npx convex dev --once` dari direktori `apps/`.
   - Jalankan `npm test`, `npm run test:ui-leak`, `npm run typecheck`, `npm run lint`, dan `npm run build`.

## 5. Kriteria Penerimaan Terukur
- Semua mutasi dan query admin menolak pemanggilan tanpa sesi admin yang sah.
- Tipe data TypeScript tetap valid (`tsc --noEmit` lolos dengan 0 error).
- 100% unit tests lolos tanpa kegagalan.
- Next.js production build sukses.

## 6. Risiko & Pertimbangan Kompatibilitas
- Kompatibilitas: Sesi admin di Next.js menggunakan Better Auth cookie/token yang diteruskan ke Convex via auth component, sehingga admin yang login di web tetap dapat mengoperasikan panel admin secara normal.
- Risiko: Pengguna yang belum login atau konsumen yang login dengan email non-admin akan menerima error otorisasi jika mencoba memanipulasi data inventaris atau membaca transaksi orang lain.
