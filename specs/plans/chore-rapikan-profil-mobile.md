# Rencana Pemeliharaan: Merapikan Tampilan Halaman Profil di Ponsel (Mobile)

## 1. Identifikasi dan Klasifikasi

- **Workflow**: `chore` (pemeliharaan tampilan antarmuka dan penataan layout tanpa mengubah model data dasar) dengan panduan `ui-design` & `ui-review`.
- **Backend Convex**: Tidak ada perubahan backend (menggunakan `api.auth.public.queries.getCurrentUser` yang sudah tersedia).
- **Frontend UI/UX**: Ya, menyempurnakan struktur layout, jarak spasi vertikal/horizontal, kartu informasi akun, pintasan aktivitas, dan pusat bantuan di `apps/app/(main)/account/page.tsx`.
- **Target Integrasi**: Lokal runtime Next.js dan styling Tailwind CSS v4.

---

## 2. Deskripsi Chore & Perilaku yang Dipertahankan

### Sasaran Pemeliharaan
Merapikan tata letak halaman akun/profil (`/account`) agar nyaman dibaca dan dioperasikan pada layar ponsel (HP), dengan:
1. Spasi yang ergonomis dan ritme vertikal yang proporsional (`space-y-4` hingga `space-y-6`), mencegah elemen bertumpuk rapat atau terlalu renggang.
2. Touch target yang bersahabat untuk jempol (minimal 44px) pada tombol navigasi, pintasan pesanan, dan tautan bantuan.
3. Melengkapi bagian profil sesuai kebutuhan pelanggan toko buah (ringkasan status akun, pintasan pelacakan pesanan, akses keranjang, katalog belanja, dan informasi layanan pelanggan WhatsApp).
4. Mempertahankan akses dan kontrol khusus untuk peran Admin Toko (`role === "admin"`).

### Perilaku yang Dipertahankan
- Proteksi otentikasi: Pengguna belum login tetap dialihkan ke `/login`.
- Peringatan otorisasi admin (`searchParams.error === "unauthorized_admin"`) tetap tampil jelas dan ramah.
- Tombol keluar akun (`AccountSignOutButton`) tetap berfungsi dengan aman.
- Hak akses dan tautan khusus panel admin (`/admin`, `/admin/pesanan`, `/admin/laporan`) tetap hanya terlihat untuk admin terverifikasi.

---

## 3. Ruang Lingkup (Scope)

### In-Scope
- Memperbarui komponen `apps/app/(main)/account/page.tsx` dengan:
  - Header profil personal dengan avatar visual inisial pengguna, nama, email, dan lencana peran (Konsumen Toko / Admin Toko).
  - Kartu Ringkasan Detail Akun (Email, Status Akun Terverifikasi, Tanggal Akses / Peran).
  - Kartu Navigasi Aktivitas Cepat: Lacak Pesanan (`/pesanan`), Keranjang Belanja (`/keranjang`), dan Belanja Buah Segar (`/`).
  - Kartu Layanan Bantuan Konsumen: Tautan WhatsApp CS Yura Sera dan informasi jam operasional toko.
  - Untuk Admin: Kartu panel kontrol admin dengan pintasan katalog, pesanan masuk, dan laporan penjualan.
  - Tombol keluar akun dengan penempatan yang rapi dan aman dari ketidaksengajaan klik.
- Menjaga kepatuhan aturan UI: Tidak menggunakan emoji, hanya ikon Lucide, palet hijau daun khas Yura Sera (`emerald-600`), dan tidak membocorkan kode spesifikasi teknis.

### Out-of-Scope
- Tidak mengubah skema Convex (`schema.ts`).
- Tidak mengubah alur otentikasi Better Auth.
- Tidak mengubah fungsionalitas tombol sign out `apps/components/account-sign-out.tsx`.

---

## 4. UI Implementation Contract (Sesuai `ui-design`)

- **Identitas & Warna**:
  - Warna dominan: Latar belakang bersih `bg-background`, kartu kontras halus `bg-card` dengan border `border-border/70`.
  - Warna aksen brand: Emerald Green (`text-emerald-700 dark:text-emerald-300`, `bg-emerald-50 dark:bg-emerald-950/40`, `border-emerald-200/80 dark:border-emerald-800/50`).
  - Lencana konsumen: `variant="secondary"`, lencana admin: `bg-emerald-600 hover:bg-emerald-700 text-white`.
- **Tipografi & Spasi**:
  - Judul halaman: `text-2xl font-bold tracking-tight sm:text-3xl`.
  - Padding kontainer HP: `px-4 py-6 sm:py-8`, lebar maksimal `max-w-3xl mx-auto`.
  - Spasi antar-bagian: `space-y-5 sm:space-y-6`.
  - Padding kartu: `p-4 sm:p-6` agar konten di HP tidak terjepit tepi layar.
- **Hierarki & Komponen**:
  - Memanfaatkan komponen shadcn `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `Badge`, `Avatar`, `Separator`.
  - Ikon Lucide resmi: `UserIcon`, `MailIcon`, `ShieldCheckIcon`, `UserCheckIcon`, `ShoppingBagIcon`, `PackageSearchIcon`, `StoreIcon`, `MessageCircleIcon`, `ClockIcon`, `ArrowRightIcon`, `CheckCircle2Icon`, `AlertTriangleIcon`.
  - Nol emoji pada antarmuka.

---

## 5. Rencana Pengujian & Validasi

- **Static & Type Checks**:
  - `npm --prefix apps run typecheck`: Memastikan tidak ada kesalahan tipe TypeScript.
- **Unit & Regression Tests**:
  - `npm --prefix apps run test`: Menjalankan suite test admin-auth, DOM nesting hydration, dan UI technical leak test.
- **E2E Assessment**:
  - Klasifikasi: `Recommended` (karena mengubah tata letak halaman akun).
  - Status: Deferred ke `/e2e-tester`.

---

## 6. Kriteria Penyelesaian

1. Tata letak halaman akun/profil nyaman dibaca di layar HP dengan jarak spasi yang teratur dan padding yang pas.
2. Informasi profil lebih lengkap: data akun, pintasan pesanan & keranjang, serta saluran bantuan WhatsApp Yura Sera.
3. Fungsi admin dan konsumen tetap terpisah sesuai otorisasi.
4. Seluruh unit tests dan typecheck lulus tanpa regresi.
