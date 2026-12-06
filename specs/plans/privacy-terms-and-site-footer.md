# Spesifikasi Rencana: Kebijakan Privasi, Syarat Ketentuan Layanan, & Standardisasi SiteFooter

Dokumen spesifikasi untuk menambahkan kepatuhan privasi data pelanggan, syarat ketentuan layanan toko buah, standardisasi footer bersama (`SiteFooter`) pada seluruh halaman utama, dan pembersihan emoji yang melanggar aturan desain antarmuka.

## 1. Definisi Masalah & Perilaku yang Diharapkan
- **Masalah**:
  1. Toko belum memiliki halaman Kebijakan Privasi (*Privacy Policy*) dan Syarat & Ketentuan (*Terms of Service*) untuk menjelaskan bagaimana data pelanggan (nama, nomor WhatsApp, alamat pengiriman) dikelola saat transaksi.
  2. Footer toko saat ini masih di-hardcode di dalam berkas halaman beranda (`apps/app/(main)/page.tsx`), sehingga halaman katalog produk (`/produk/[id]`), keranjang, checkout, dan pelacakan pesanan tidak memiliki footer resmi.
  3. Terdapat penggunaan emoji (`🍃`) pada teks slogan footer di beranda, yang melanggar aturan baku repository: *"NEVER use emojis in the page design. Use Lucide icons instead."*
- **Perilaku yang Diharapkan**:
  1. Komponen terpadu `SiteFooter` (`apps/components/site-footer.tsx`) dibuat dengan desain rapi, profesional, ramah aksesibilitas, dan bebas emoji (menggunakan ikon Lucide).
  2. `SiteFooter` dipasang secara terpusat di `apps/app/(main)/layout.tsx` sehingga tampil konsisten di semua halaman publik belanja.
  3. Halaman `apps/app/(main)/kebijakan-privasi/page.tsx` menyediakan informasi transparan mengenai pengumpulan data identitas pembeli, penggunaan nomor WhatsApp untuk koordinasi pesanan & ongkir, dan jaminan kerahasiaan data tanpa pembagian ke pihak ketiga komersial.
  4. Halaman `apps/app/(main)/syarat-ketentuan/page.tsx` menyediakan ketentuan pemesanan buah segar, garansi kesegaran, kebijakan pengembalian / komplain buah rusak, dan metode pembayaran (Transfer Manual & COD).
  5. Seluruh tautan navigasi footer mengarah ke rute yang valid dan dapat diakses dengan mulus.

## 2. Ruang Lingkup (In-Scope & Out-of-Scope)
- **Dalam Lingkup**:
  - Pembuatan komponen `apps/components/site-footer.tsx` (termasuk floating WhatsApp button terintegrasi).
  - Pemasangan `SiteFooter` di `apps/app/(main)/layout.tsx`.
  - Pembersihan footer inline dan emoji di `apps/app/(main)/page.tsx`.
  - Pembuatan halaman `apps/app/(main)/kebijakan-privasi/page.tsx` dengan metadata Next.js lengkap.
  - Pembuatan halaman `apps/app/(main)/syarat-ketentuan/page.tsx` dengan metadata Next.js lengkap.
  - Penambahan unit test verifikasi keberadaan halaman privasi, syarat ketentuan, dan kepatuhan anti-emoji pada footer.
- **Luar Lingkup**:
  - Halaman admin backend (panel admin tetap menggunakan `apps/app/admin/layout.tsx` yang terpisah).
  - Skema basis data Convex (kebijakan bersifat informatif statis/server-rendered).

## 3. Bukti & Berkas Terkait
- `apps/components/site-footer.tsx` (berkas baru)
- `apps/app/(main)/layout.tsx` (modifikasi untuk menyertakan `SiteFooter`)
- `apps/app/(main)/page.tsx` (penghapusan footer inline dan tombol melayang yang dipindahkan ke footer bersama)
- `apps/app/(main)/kebijakan-privasi/page.tsx` (berkas baru)
- `apps/app/(main)/syarat-ketentuan/page.tsx` (berkas baru)
- `apps/tests/privacy-and-terms.test.ts` (berkas uji baru)

## 4. Kebutuhan Implementasi Terurut
1. **Buat Komponen `SiteFooter`**:
   - Struktur 4 kolom informatif: Identitas Brand (logo, nama, slogan bebas emoji dengan ikon Lucide `Leaf`), Informasi Navigasi (termasuk Kebijakan Privasi & Syarat Ketentuan), Kontak & Jam Operasional Toko, dan Area Layanan Pengiriman.
   - Pindahkan tombol melayang WhatsApp (*floating action button*) ke dalam footer bersama agar dapat diakses dari halaman manapun.
2. **Pasang `SiteFooter` di Layout Utama**:
   - Integrasikan `<SiteFooter />` di `apps/app/(main)/layout.tsx`.
3. **Bersihkan `page.tsx`**:
   - Hapus tag `<footer>` inline dan `<aside>` tombol WhatsApp di `apps/app/(main)/page.tsx`.
4. **Buat Halaman Kebijakan Privasi**:
   - Rute `/kebijakan-privasi` dengan tata letak bersih menggunakan komponen kartu (`Card`), heading jelas, rincian hak privasi pembeli buah, dan tombol kembali ke beranda.
5. **Buat Halaman Syarat & Ketentuan**:
   - Rute `/syarat-ketentuan` mencakup ketentuan transaksi buah segar, standar kualitas buah saat pengiriman, prosedur komplain jika buah rusak dalam 1x24 jam via WhatsApp.
6. **Tulis Unit Test**:
   - Validasi ketiadaan emoji pada berkas UI footer dan halaman legal.
   - Validasi struktur rute dan kelengkapan kontak toko pada halaman legal.

## 5. Kriteria Penerimaan Terukur
- Tidak ada emoji dalam kode halaman antarmuka (`leaf`, `smile`, dll.).
- Footer muncul dengan rapi di seluruh halaman publik belanja.
- Halaman `/kebijakan-privasi` dan `/syarat-ketentuan` dapat diakses dan lulus kompilasi Next.js (`npm run build`).
- `npm test`, `npm run test:ui-leak`, `npm run typecheck`, dan `npm run lint` lulus 100% tanpa error.

## 6. Pertimbangan Keamanan & Aksesibilitas
- Aksesibilitas: Tautan memiliki teks kontras tinggi terhadap latar hijau tua toko (`#06472e` dengan `#dcebe0` dan `#ffffff`), lolos uji kontras WCAG AA.
- Tombol WhatsApp melayang dilengkapi `aria-label="Tanya Buah via WhatsApp"`.
- Nol kebocoran kode teknis (`SCR-*`, `TASK-*`, dll.).

## 7. Perintah Validasi Repositori
- `npm --prefix apps test`
- `npm --prefix apps run test:ui-leak`
- `npm --prefix apps run typecheck`
- `npm --prefix apps run lint`
- `npm --prefix apps run build`
