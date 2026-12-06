# Rencana Pemeliharaan: Penghapusan Sidebar Dummy SaaS dari Layout Konsumen

## 1. Definisi Masalah & Perilaku yang Diharapkan
- **Masalah**: Pada `apps/app/(main)/layout.tsx`, ketika pengguna terautentikasi (login sebagai konsumen), layout membungkus halaman dengan `SidebarProvider` dan `AppSidebar` (yang berisi menu dummy starter template SaaS: *New PRD, Lifecycle, Analytics, Projects, Word Assistant*). Hal ini membuat konsumen melihat sidebar workspace internal yang tidak relevan dengan toko buah Yura Sera.
- **Perilaku yang Diharapkan**:
  - Halaman toko dan akun konsumen (`/`, `/account`, `/keranjang`, `/checkout`, `/produk/[id]`, `/pesanan`) tampil bersih tanpa sidebar dummy SaaS, baik dalam kondisi tamu (guest) maupun pengguna terautentikasi (login).
  - Navigasi utama bagi konsumen adalah `SiteHeader` (Katalog Buah, Lacak Pesanan, Keranjang Belanja, Hubungi WhatsApp, dan Akun Saya / Masuk).
  - Panel admin tetap menggunakan `AdminHeader` mandiri di `/admin`.

## 2. Ruang Lingkup
- **Dalam Lingkup (In-Scope)**:
  - Menyederhanakan `apps/app/(main)/layout.tsx` untuk menghapus pembungkus `SidebarProvider` dan `AppSidebar`.
  - Memastikan `SiteHeader` dan konten utama tetap ter-render secara utuh dan responsif.
  - Memastikan pemeriksaan tipe `tsc --noEmit`, `npm run lint`, dan seluruh unit tests (`npm test`) lolos tanpa regresi.
- **Luar Lingkup (Out-of-Scope)**:
  - Perubahan fungsionalitas keranjang belanja, katalog, atau otentikasi.
  - Perubahan rute panel `/admin`.

## 3. File yang Terkait
- `apps/app/(main)/layout.tsx`: Layout utama storefront dan akun pengguna.

## 4. Rencana Pengujian & Validasi
- Jalankan pemeriksaan lint: `npm --prefix apps run lint`
- Jalankan pemeriksaan tipe: `npm --prefix apps run typecheck`
- Jalankan rangkaian unit test: `npm --prefix apps test`
- Jalankan pemindaian kebocoran UI: `npm --prefix apps run test:ui-leak`
- Jalankan build produksi Next.js: `npm --prefix apps run build`

## 5. E2E Assessment
- Klasifikasi: `Recommended` (Perubahan visual pada layout browser pengguna setelah login).
- Handoff Spec: `specs/e2e/chore-clean-consumer-layout.md`.
