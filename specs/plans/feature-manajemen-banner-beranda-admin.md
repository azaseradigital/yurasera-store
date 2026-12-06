# Spesifikasi Rencana: Fitur Manajemen Banner Hero Beranda di Dashboard Admin (CHG-007)

Dokumen rencana teknis dan desain implementasi fitur pengelolaan foto banner utama (*hero section*) beranda secara mandiri oleh admin toko Yura Sera.

## 1. Masalah & Perilaku yang Diharapkan
- **Masalah**: Foto hero banner di halaman beranda saat ini masih berstatus gambar statis (hardcoded URL). Pemilik toko atau staf admin tidak dapat mengganti foto promosi/display buah segar secara berkala tanpa menyunting kode sumber aplikasi.
- **Perilaku yang Diharapkan**:
  1. Di panel admin (`/admin/banner`), admin dapat melihat foto banner yang sedang aktif.
  2. Admin dapat mengunggah file foto baru dari penyimpanan ponsel pintar (HP) atau komputer (format JPG, PNG, WebP) dengan pratinjau instan (*live preview*).
  3. Admin dapat menyimpan foto tersebut ke backend Convex (tabel `storeSettings`).
  4. Halaman depan toko (`/`) secara reaktif menampilkan foto banner aktif terbaru, tetap berpadu dengan bingkai responsif dan badge artisanal "Segar Alami Berkualitas".
  5. Admin dapat mengembalikan foto ke gambar standar toko (*default*) dengan tombol "Gunakan Banner Bawaan".

## 2. Ruang Lingkup (In-Scope & Out-of-Scope)
- **Dalam Lingkup**:
  - Penambahan tabel `storeSettings` pada skema Convex (`apps/convex/schema.ts`).
  - Query publik `getStoreSetting` atau `getHeroBanner` di `apps/convex/settings/public/queries.ts`.
  - Mutasi admin `updateHeroBanner` dan `resetHeroBanner` di `apps/convex/settings/public/mutations.ts` dengan proteksi autentikasi admin.
  - Halaman antarmuka admin baru di `apps/app/admin/banner/page.tsx` dengan fitur upload berkas lokal (base64 / file picker), pratinjau, dan tombol simpan.
  - Penambahan tab navigasi "Banner Beranda" pada `apps/components/admin-header.tsx`.
  - Integrasi reaktif `apps/app/(main)/page.tsx` untuk menampilkan foto banner aktif dari Convex (dengan fallback ke gambar standar).
  - Unit tests untuk validasi logika setting & otorisasi.
- **Luar Lingkup**:
  - Carousel multi-slide banner berputar otomatis (fokus Rilis 1.0 adalah satu foto hero banner utama yang estetik dan berdampak visual tinggi).
  - Editor crop gambar lanjutan di sisi klien (gambar otomatis diatur dengan proporsi *object-cover* / *object-contain* yang adaptif di berbagai ukuran layar).

## 3. Berkas yang Terkait
- `apps/convex/schema.ts`
- `apps/convex/settings/public/queries.ts`
- `apps/convex/settings/public/mutations.ts`
- `apps/components/admin-header.tsx`
- `apps/app/admin/banner/page.tsx`
- `apps/app/(main)/page.tsx`
- `apps/tests/banner-settings.test.ts`
- `.planora/EXECUTION/TODO.md`

## 4. Kebutuhan Implementasi Terurut Berdasarkan Dependensi
1. **Backend Convex (Skema & Fungsi)**:
   - Definisikan tabel `storeSettings` di `apps/convex/schema.ts` dengan index `by_key`.
   - Implementasikan query `getHeroBanner` yang mengembalikan URL/data gambar banner aktif atau `null`.
   - Implementasikan mutasi `updateHeroBanner` yang memvalidasi otorisasi admin (`requireAdminUser`) dan memperbarui konfigurasi banner.
   - Implementasikan mutasi `resetHeroBanner` untuk menghapus banner kustom dan kembali ke gambar default.
   - Verifikasi melalui `npx convex dev --once` hingga keluar `Convex functions ready!`.
2. **Antarmuka Pengelolaan Admin (`/admin/banner`)**:
   - Bangun layar `apps/app/admin/banner/page.tsx` menggunakan komponen shadcn/ui (`Card`, `Button`, `Input`, `Badge`).
   - Sediakan tombol input berkas lokal (*file input*) yang mendukung pengambilan foto langsung dari kamera/galeri HP maupun komputer.
   - Sediakan area pratinjau gambar sebelum disimpan dan tombol "Simpan Banner Beranda".
   - Sediakan indikator feedback visual sukses / gagal dengan feedback yang jelas.
   - Tambahkan tautan menu "Banner Beranda" pada `apps/components/admin-header.tsx`.
3. **Penyelarasan Tampilan Beranda Publik (`/`)**:
   - Hubungkan query `getHeroBanner` pada `apps/app/(main)/page.tsx`.
   - Gunakan URL banner kustom jika ada; jika tidak ada atau sedang loading, gunakan gambar default berkualitas tinggi.
   - Pastikan badge artisanal "Segar Alami Berkualitas" tetap melayang di atas foto dengan manis.

## 5. Kriteria Penerimaan Terukur (Measurable Acceptance Criteria)
- `BAN-AC-001`: Admin dapat memilih file foto (JPG, PNG, WebP) dari HP atau komputer dan melihat pratinjau thumbnail secara instan.
- `BAN-AC-002`: Menekan "Simpan Banner Beranda" menyimpan data ke Convex dan memberikan notifikasi sukses.
- `BAN-AC-003`: Halaman beranda `/` menampilkan gambar banner baru tersebut secara otomatis tanpa perlu mengubah kode.
- `BAN-AC-004`: Menekan "Gunakan Banner Bawaan" mengembalikan foto hero beranda ke gambar default toko.
- `BAN-AC-005`: Upaya mutasi oleh non-admin ditolak oleh backend Convex.
- `BAN-AC-006`: Pemindaian kebocoran UI regex menghasilkan 0 kesalahan (bebas dari `SCR-*`, `BAN-FR-*`, dll).

## 6. Risiko & Pertimbangan Kompatibilitas
- **Ukuran File**: Gambar resolusi tinggi dari kamera HP bisa berukuran lebih dari 5MB. Solusi: Lakukan resize / kompresi sisi klien (canvas) sebelum disimpan sebagai base64 atau batasi ukuran unggahan maksimal 2MB untuk menjaga performa cepat dan hemat memori database.
- **Ketersediaan Offline / Fallback**: Jika koneksi lambat, beranda langsung merender gambar default terlebih dahulu sehingga tidak ada layout shift atau area kosong.

## 7. Perintah Validasi
- `npm --prefix apps test`
- `npm --prefix apps run test:ui-leak`
- `npm --prefix apps run typecheck`
- `npm --prefix apps run lint`
- `npm --prefix apps run build`
