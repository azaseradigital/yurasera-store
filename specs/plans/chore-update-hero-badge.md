# Chore Plan: Pembaruan Teks Badge Hero Halaman Utama

## 1. Deskripsi & Tujuan (Chore Description)
Memperbarui salinan teks (copywriting) pada elemen badge hero di halaman utama (`apps/app/(main)/page.tsx`), tanpa mengubah fungsionalitas, ikon, atau komponen lainnya.

Teks lama:
> "Garansi Segar & Manis Alami Setiap Hari"

Teks baru:
> "Pilihan Buah Segar Setiap Hari"

## 2. Ruang Lingkup (Scope)
- **In scope**:
  - Mengubah teks di dalam tag `<span>` pada badge hero di `apps/app/(main)/page.tsx`.
- **Out of scope**:
  - Mengubah ikon `SparklesIcon` atau styling badge.
  - Mengubah heading, subtitle, input pencarian, kategori, maupun bagian lain.
  - Mengubah Convex backend.

## 3. Identifikasi dan Bukti (Evidence & Classification)
- **Intent**: Maintenance / Chore (Copywriting update).
- **Backend Convex**: Tidak terpengaruh.
- **Frontend UI**: Minor copy update pada badge hero banner.
- **Integrasi Pihak Ketiga**: Tidak ada.

## 4. File Terkait (Relevant Files)
- `apps/app/(main)/page.tsx`: Komponen `HomePage` baris 58.

## 5. Rencana Tugas Implementasi (Implementation Tasks)
1. Perbarui teks di `apps/app/(main)/page.tsx` dari `Garansi Segar & Manis Alami Setiap Hari` menjadi `Pilihan Buah Segar Setiap Hari`.
2. Pastikan tidak ada kebocoran kode spesifikasi teknis.
3. Jalankan unit test dan typecheck untuk memvalidasi tidak ada regresi.

## 6. Kriteria Penerimaan (Measurable Acceptance Criteria)
1. Badge hero menampilkan teks "Pilihan Buah Segar Setiap Hari".
2. Tampilan styling badge dan ikon `SparklesIcon` tetap utuh.
3. Seluruh unit tests dan pemeriksaan tipe TypeScript lulus tanpa error.

## 7. Penilaian Risiko & E2E (Risk & E2E Assessment)
- **Risiko**: Rendah.
- **E2E Recommendation**: `Not needed` (perubahan teks statis pada badge UI).

## 8. Perintah Validasi (Validation Commands)
- `npm --prefix apps run test`: Memastikan seluruh unit test lulus.
- `npm --prefix apps run typecheck`: Memastikan integritas tipe TypeScript.
- `npm --prefix apps run test:ui-leak`: Memastikan tidak ada kebocoran kode teknis.
