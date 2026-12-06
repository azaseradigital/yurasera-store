# Chore Plan: Pembaruan Teks Hero Subtitle Halaman Utama

## 1. Deskripsi & Tujuan (Chore Description)
Memperbarui salinan teks (copywriting) pada bagian hero subtitle di halaman utama (`apps/app/(main)/page.tsx`) agar lebih persuasif dan sesuai arahan branding keluarga, tanpa mengubah fungsi tombol, navigasi, pencarian, maupun komponen lain.

Teks lama:
> "Nikmati aneka buah lokal dan impor berkualitas prima. Dipetik dan dipilih dengan teliti, siap dinikmati bersama keluarga tercinta."

Teks baru:
> **Buah Segar, Pilihan Keluarga**
> 
> Beragam buah tersedia untuk menemani keseharian Anda. Pilih buah favorit, pesan dengan mudah, dan nikmati kesegarannya bersama keluarga.

## 2. Ruang Lingkup (Scope)
- **In scope**:
  - Mengubah elemen subtitle hero di `apps/app/(main)/page.tsx`.
  - Menggunakan semantik tag yang valid (misalnya `<strong className="font-semibold text-foreground block mb-1">` dan teks lanjutan) agar menjaga estetika UI, kontras tema (light/dark mode), serta keamanan DOM hydration.
- **Out of scope**:
  - Mengubah fungsionalitas tombol, bilah pencarian, filter kategori, maupun kartu katalog buah.
  - Mengubah Convex backend atau schema.
  - Mengubah konfigurasi rute atau navigasi header/footer.

## 3. Identifikasi dan Bukti (Evidence & Classification)
- **Intent**: Maintenance / Chore (Copywriting update).
- **Backend Convex**: Tidak terpengaruh (tidak ada manipulasi query/mutation).
- **Frontend UI**: Perubahan minor pada copywriting subtitle hero di halaman utama.
- **Integrasi Pihak Ketiga**: Tidak ada.

## 4. File Terkait (Relevant Files)
- `apps/app/(main)/page.tsx`: Berisi komponen `HomePage` dan elemen hero subtitle yang akan diperbarui.

## 5. Rencana Tugas Implementasi (Implementation Tasks)
1. Perbarui teks di `apps/app/(main)/page.tsx` pada baris 68-70 dengan struktur:
   - Judul tebal: `Buah Segar, Pilihan Keluarga` (menggunakan tag `strong` berkelas `font-semibold text-foreground block mb-1` atau setara).
   - Paragraf deskripsi: `Beragam buah tersedia untuk menemani keseharian Anda. Pilih buah favorit, pesan dengan mudah, dan nikmati kesegarannya bersama keluarga.`.
2. Pastikan tidak ada kode teknis atau kebocoran spesifikasi internal (bebas dari aturan `SCR-*`, `FR-*`, dll).
3. Verifikasi struktur DOM untuk mencegah nesting yang tidak valid (DOM nesting hydration check).

## 6. Kriteria Penerimaan (Measurable Acceptance Criteria)
1. Teks hero subtitle di `apps/app/(main)/page.tsx` menampilkan judul tebal "**Buah Segar, Pilihan Keluarga**" dan paragraf "Beragam buah tersedia untuk menemani keseharian Anda. Pilih buah favorit, pesan dengan mudah, dan nikmati kesegarannya bersama keluarga.".
2. Seluruh fungsionalitas lain (tombol cari, filter kategori, keranjang, add to cart) tetap bekerja 100% tanpa perubahan logika.
3. Seluruh unit test (`npm run test`) dan pemeriksaan tipe TypeScript (`npm run typecheck`) lulus tanpa error.

## 7. Penilaian Risiko & E2E (Risk & E2E Assessment)
- **Risiko**: Rendah (hanya perubahan copy text statis).
- **E2E Recommendation**: `Not needed` (perubahan berupa modifikasi teks statis subtitle hero tanpa dampak pada alur interaktif atau state mesin).

## 8. Perintah Validasi (Validation Commands)
- `npm --prefix apps run test`: Memastikan seluruh unit test lulus tanpa regresi.
- `npm --prefix apps run typecheck`: Memastikan tidak ada kesalahan tipe TypeScript.
- `npm --prefix apps run test:ui-leak`: Memastikan tidak ada kode teknis yang bocor ke UI.
