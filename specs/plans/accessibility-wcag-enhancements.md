# Spesifikasi Rencana: Peningkatan Aksesibilitas WCAG AA & Kelengkapan ARIA

Dokumen spesifikasi untuk memperkuat aksesibilitas antarmuka pengguna toko Yura Sera sesuai standar WCAG 2.1 Level AA, kelengkapan atribut ARIA, asosiasi label formulir dan pesan galat (*error alert*), serta penamaan aksesibel pada seluruh tombol ikon dan kontrol interaktif.

## 1. Definisi Masalah & Perilaku yang Diharapkan
- **Masalah**:
  1. Tombol tambah ke keranjang pada kartu produk (`ProductCard`) belum memiliki `aria-label` deskriptif yang memuat nama produk yang ditambahkan.
  2. Input pencarian dan tombol cari pada halaman pelacakan detail pesanan (`/pesanan/[nomorPesanan]`) belum dilengkapi `aria-label`.
  3. Pilihan metode pembayaran pada formulir checkout (`/checkout`) belum menggunakan peranan radio group ARIA (`role="radiogroup"` dan `role="radio"` dengan `aria-checked`), sehingga pembaca layar (*screen reader*) tidak dapat mengidentifikasi grup seleksi tersebut.
  4. Pesan galat validasi pada formulir checkout dan pelacakan belum terhubung secara semantik dengan atribut `aria-invalid`, `aria-describedby`, dan `role="alert"`.
  5. Tombol aksi pada tabel inventaris admin (`Simpan`, `Batal`, `Ubah`, `Arsip`) belum memiliki `aria-label` kontekstual untuk layar sentuh / mobile saat label teks disembunyikan.
- **Perilaku yang Diharapkan**:
  1. Seluruh kontrol interaktif memiliki nama yang dapat diakses (*accessible name*) baik visual maupun melalui *screen reader*.
  2. Pesan kesalahan formulir langsung diumumkan ke pengguna pembaca layar melalui `role="alert"` atau `aria-live="polite"`.
  3. Struktur grup seleksi metode pembayaran dikenali sebagai radio group standar.
  4. Fokus keyboard (*keyboard navigation* & *focus rings*) bekerja mulus di seluruh elemen formulir dan tombol.

## 2. Ruang Lingkup (In-Scope & Out-of-Scope)
- **Dalam Lingkup**:
  - `apps/components/product-card.tsx`: Menambahkan `aria-label` dinamis pada tombol keranjang.
  - `apps/app/(main)/checkout/page.tsx`: Menambahkan `role="radiogroup"`, `role="radio"`, `aria-checked`, `aria-invalid`, dan `aria-describedby` pada formulir checkout.
  - `apps/app/(main)/pesanan/page.tsx`: Menghubungkan pesan galat pencarian pesanan dengan `role="alert"` dan `aria-describedby`.
  - `apps/app/(main)/pesanan/[nomorPesanan]/page.tsx`: Menambahkan `aria-label` pada form pencarian alternatif.
  - `apps/app/admin/produk/page.tsx`: Melengkapi `aria-label` pada tombol aksi cepat stok dan pengarsipan produk.
  - `apps/app/admin/pesanan/page.tsx`: Melengkapi `aria-label` pada tombol rincian pesanan.
  - `apps/tests/accessibility.test.ts`: Menambahkan unit test otomatis untuk memverifikasi kepatuhan kelengkapan atribut ARIA.
- **Luar Lingkup**:
  - Modifikasi skema atau fungsi backend Convex.
  - Perubahan desain visual / tata letak umum yang sudah disetujui.

## 3. Berkas Terkait
- `apps/components/product-card.tsx`
- `apps/app/(main)/checkout/page.tsx`
- `apps/app/(main)/pesanan/page.tsx`
- `apps/app/(main)/pesanan/[nomorPesanan]/page.tsx`
- `apps/app/admin/produk/page.tsx`
- `apps/app/admin/pesanan/page.tsx`
- `apps/tests/accessibility.test.ts` (berkas uji baru)

## 4. Kriteria Penerimaan Terukur
- Semua formulir input menyertakan atribut ARIA yang valid saat terjadi galat validasi.
- Seluruh tombol interaktif tanpa teks visual memiliki atribut `aria-label` yang jelas.
- Unit test aksesibilitas baru lolos 100%.
- `npm test`, `npm run test:ui-leak`, `npm run typecheck`, `npm run lint`, dan `npm run build` berhasil tanpa kegagalan.

## 5. Perintah Validasi
- `npm --prefix apps test`
- `npm --prefix apps run test:ui-leak`
- `npm --prefix apps run typecheck`
- `npm --prefix apps run lint`
- `npm --prefix apps run build`
