# Spesifikasi Rencana: Runbook Operasional (Backup Convex & Panduan Setup Domain)

Dokumen spesifikasi untuk melengkapi kesiapan operasional (*operational readiness*) Toko Yura Sera sebelum peluncuran produksi, mencakup prosedur pencadangan data (*backup/restore*), kebersihan repositori terhadap kebocoran data ekspor, dan panduan konfigurasi domain resmi serta variabel lingkungan produksi.

## 1. Definisi Masalah & Perilaku yang Diharapkan
- **Masalah**:
  1. Belum ada panduan operasional tertulis (*runbook*) mengenai tata cara mencadangkan data katalog produk dan pesanan pembeli pada backend Convex.
  2. Berkas `.gitignore` belum mengecualikan arsip ekspor data (`*.zip`, `backup-*`), sehingga ada risiko berkas snapshot data riil pelanggan secara tidak sengaja ter-commit ke repositori Git.
  3. Belum ada panduan komprehensif mengenai konfigurasi variabel lingkungan produksi (*environment variables*), integrasi DNS custom domain, rebinding origin Better Auth, serta batas kuota layanan (*Convex Free Tier vs Pro*).
- **Perilaku yang Diharapkan**:
  1. Repositori memiliki aturan proteksi Git (`.gitignore`) yang secara tegas mengabaikan berkas `.zip`, `backup-*`, dan `export-*`.
  2. Tersedia dokumen panduan pemulihan bencana (*Disaster Recovery Runbook*) di `docs/runbook-backup-recovery.md` dengan instruksi teruji: export snapshot, uji coba restore (*restore drill*), dan prosedur darurat restore ke production.
  3. Tersedia dokumen panduan domain & deployment di `docs/setup-domain-dan-deployment.md` yang merinci checklist DNS, variabel lingkungan produksi, dan pemantauan biaya Convex.
  4. Unit test operasional di `apps/tests/operational-readiness.test.ts` memverifikasi integritas dokumen dan aturan `.gitignore`.

## 2. Ruang Lingkup (In-Scope & Out-of-Scope)
- **Dalam Lingkup**:
  - Pembaruan `.gitignore` utama dan `apps/.gitignore`.
  - Pembuatan `docs/runbook-backup-recovery.md`.
  - Pembuatan `docs/setup-domain-dan-deployment.md`.
  - Penambahan unit test `apps/tests/operational-readiness.test.ts`.
- **Luar Lingkup**:
  - Eksekusi deploy ke domain live atau perubahan konfigurasi DNS nyata (harus dilakukan oleh pemilik domain).
  - Mutasi skema basis data Convex.

## 3. Berkas Terkait
- `.gitignore`
- `apps/.gitignore`
- `docs/runbook-backup-recovery.md` (baru)
- `docs/setup-domain-dan-deployment.md` (baru)
- `apps/tests/operational-readiness.test.ts` (baru)

## 4. Kriteria Penerimaan Terukur
- `git check-ignore backup-20261026.zip` menghasilkan output positif (berkas snapshot diabaikan).
- Dokumen runbook dan panduan domain lengkap dan jelas dalam bahasa Indonesia.
- Seluruh unit tests lulus (`npm test`).
- `test:ui-leak`, `typecheck`, `lint`, dan `build` lulus tanpa error.

## 5. Perintah Validasi
- `git check-ignore backup-20261026.zip`
- `npm --prefix apps test`
- `npm --prefix apps run test:ui-leak`
- `npm --prefix apps run typecheck`
- `npm --prefix apps run lint`
- `npm --prefix apps run build`
