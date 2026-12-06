# TODO Eksekusi — Yura Sera

Dokumen ini adalah ledger hidup untuk pelaksanaan bertahap. Perbarui pada saat pekerjaan dimulai, diblokir, dan selesai.

## Legenda status

- `pending` — belum dimulai
- `in_progress` — sedang dikerjakan
- `blocked` — tidak dapat dilanjutkan sampai blocker terselesaikan
- `done` — selesai dan telah diverifikasi
- `skipped` — sengaja tidak dikerjakan dengan alasan tercatat

## Checklist eksekusi

- [x] `TASK-001` — Inisialisasi skema database Convex untuk entitas Produk dan Pesanan
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `convex`
  - Fase: `phase-01`
  - Requirements: `KAT-FR-001`, `ORD-FR-001`
  - Pengalaman: `UI/screens/beranda-dan-katalog.md`
  - Dependensi: none
  - Validasi: `npx convex dev --once` selesai tanpa error; tabel `products` dan `orders` terdefinisi di schema
  - Bukti: apps/convex/schema.ts dibuat dengan tabel products & orders, index by_kategori, by_isActive, search_nama, by_nomorPesanan; verifikasi lulus via convex dev --once (Convex functions ready!) dan typecheck tsc --noEmit pass.

- [x] `TASK-002` — Halaman katalog buah dan kartu produk responsif
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-01`
  - Requirements: `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `KAT-AC-001`, `KAT-AC-002`, `KAT-AC-003`
  - Pengalaman: `UI/screens/beranda-dan-katalog.md`, `UI/components/kartu-produk.md`
  - Dependensi: `TASK-001`
  - Validasi: Katalog tampil 2 kolom di mobile dan 4 kolom di desktop; filter kategori berfungsi; pencarian cepat < 500 ms
  - Bukti: apps/app/(main)/page.tsx dan apps/components/product-card.tsx diimplementasikan dengan query Convex listProducts & searchProducts; tsc --noEmit lolos; next build sukses; pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-002-katalog-produk.md.

- [x] `TASK-003` — Halaman detail produk dengan pengatur kuantitas
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-01`
  - Requirements: `KAT-FR-004`, `KAT-AC-004`
  - Pengalaman: `UI/screens/detail-produk.md`
  - Dependensi: `TASK-001`
  - Validasi: Halaman detail memuat nama, foto, harga, satuan, stok, dan deskripsi buah; stok habis menonaktifkan tombol
  - Bukti: apps/app/(main)/produk/[id]/page.tsx diimplementasikan dengan query getProduct, pengatur kuantitas +/- dinamis, kalkulasi subtotal, proteksi stok habis; tsc --noEmit lolos; next build route /produk/[id] sukses; pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-003-detail-produk.md.

- [x] `TASK-004` — Keranjang belanja dan drawer interaktif
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-02`
  - Requirements: `ORD-FR-001`, `ORD-FR-002`, `ORD-AC-001`, `ORD-AC-002`
  - Pengalaman: `UI/screens/keranjang-dan-checkout.md`, `UI/components/keranjang-sheet.md`
  - Dependensi: `TASK-002`
  - Validasi: Penambahan/pengurangan kuantitas memperbarui subtotal secara real-time; stok melebihi batas dicegah
  - Bukti: apps/lib/cart-context.tsx dan apps/components/cart-sheet.tsx diimplementasikan dengan persistence localStorage, kontrol +/- kuantitas, subtotal dinamis, badge header; tsc --noEmit lolos; next build sukses; pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-004-keranjang-drawer.md.

- [x] `TASK-005` — Formulir checkout tanpa akun (guest checkout) dan pembuatan pesanan
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `convex`
  - Fase: `phase-02`
  - Requirements: `ORD-FR-003`, `ORD-FR-004`, `ORD-FR-005`, `ORD-AC-003`, `ORD-AC-004`, `ORD-AC-005`
  - Pengalaman: `UI/screens/keranjang-dan-checkout.md`, `UI/patterns/alur-checkout-guest.md`
  - Dependensi: `TASK-004`
  - Validasi: Nomor pesanan unik `YS-YYYYMMDD-XXXX` terbuat; validasi WhatsApp Indonesia aktif; stok tercadang saat pesanan dibuat
  - Bukti: apps/app/(main)/checkout/page.tsx diimplementasikan dengan form guest checkout (nama, WhatsApp, alamat, catatan), selector metode pembayaran (Transfer/COD), ringkasan belanja sticky, validasi inline, order creation via Convex createOrder mutation, dan tampilan sukses dengan nomor pesanan + tautan WhatsApp; tsc --noEmit lolos; next build sukses (route /checkout terdaftar); 7/7 unit tests pass; pemindaian UI leak bersih.

- [x] `TASK-006` — Halaman pelacakan pesanan publik dan tombol WhatsApp
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-02`
  - Requirements: `TRK-FR-001`, `TRK-FR-002`, `TRK-FR-003`, `TRK-AC-001`, `TRK-AC-002`, `TRK-AC-003`
  - Pengalaman: `UI/screens/pelacakan-pesanan.md`, `UI/patterns/konfirmasi-whatsapp.md`
  - Dependensi: `TASK-005`
  - Validasi: Pelacakan berhasil dengan nomor pesanan valid; progress stepper status tepat; tautan WhatsApp terbuka dengan draf pesan lengkap
  - Bukti: apps/app/(main)/pesanan/page.tsx (form pencarian) dan apps/app/(main)/pesanan/[nomorPesanan]/page.tsx (detail + progress stepper 4 tahap + tombol WhatsApp) diimplementasikan; tsc --noEmit lolos; next build sukses (route /pesanan dan /pesanan/[nomorPesanan] terdaftar); spec E2E disiapkan di specs/e2e/task-006-pelacakan-pesanan.md.

- [x] `TASK-007` — Autentikasi dan otorisasi halaman admin
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `convex`
  - Fase: `phase-03`
  - Requirements: `PROD-FR-001`, `PROD-AC-001`
  - Pengalaman: `UI/screens/dashboard-admin.md`
  - Dependensi: `TASK-001`
  - Validasi: Akses rute `/admin` tanpa sesi valid dialihkan ke halaman login; login dengan kredensial admin berhasil membuka dashboard
  - Bukti: apps/convex/auth/private/helpers.ts dan apps/convex/auth/public/queries.ts dibuat dan lolos convex dev --once (Convex functions ready!); apps/app/admin/layout.tsx dan apps/app/admin/page.tsx diimplementasikan dengan server-side auth redirect ke /login, shell navigasi tab admin, profil admin, dan logout; header toko diperbarui; 12/12 unit tests pass; tsc --noEmit pass; next build sukses (route /admin terdaftar); pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-007-admin-auth.md.

- [x] `TASK-008` — Manajemen produk admin (CRUD dan stok)
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-03`
  - Requirements: `PROD-FR-002`, `PROD-FR-003`, `PROD-FR-004`, `PROD-AC-002`, `PROD-AC-003`, `PROD-AC-004`
  - Pengalaman: `UI/screens/dashboard-admin.md`, `UI/components/kartu-produk.md`
  - Dependensi: `TASK-007`
  - Validasi: Tambah, ubah, dan nonaktifkan produk berhasil; perubahan tersinkronisasi langsung ke etalase pelanggan; validasi form menolak harga/stok negatif
  - Bukti: apps/convex/products/public/mutations.ts dibuat dengan mutasi createProduct, updateProduct, quickUpdateStock, toggleProductStatus; listAdminProducts ditambahkan ke queries; lolos convex dev --once (Convex functions ready!); apps/app/admin/produk/page.tsx diimplementasikan dengan tabel inventaris lengkap, quick update stok inline, modal dialog tambah/ubah buah, filter kategori, search nama, dan indikator stok menipis oranye (< 5); 18/18 unit tests pass; tsc --noEmit pass; next build sukses (route /admin/produk terdaftar); pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-008-manajemen-produk.md.

- [x] `TASK-009` — Manajemen pesanan dan pembaruan status pembayaran
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-03`
  - Requirements: `MGT-FR-001`, `MGT-FR-002`, `MGT-FR-003`, `MGT-AC-001`, `MGT-AC-002`, `MGT-AC-003`
  - Pengalaman: `UI/screens/dashboard-admin.md`, `UI/components/tabel-pesanan.md`
  - Dependensi: `TASK-007`, `TASK-005`
  - Validasi: Filter status pesanan berfungsi; pembaruan tahapan tersinkronisasi ke halaman pelacakan pelanggan; tombol WhatsApp mengarahkan ke nomor pembeli yang benar
  - Bukti: apps/convex/orders/public/queries.ts ditambahkan listAdminOrders; apps/convex/orders/public/mutations.ts ditambahkan updateOrderStatus (dengan auto restoreStock saat dibatalkan), updatePaymentStatus, updateOngkosKirim; lolos convex dev --once (Convex functions ready!); apps/app/admin/pesanan/page.tsx diimplementasikan dengan tabel pesanan responsif, kartu ringkasan pesanan mendesak, filter status pesanan & pembayaran, tombol WhatsApp direct ke pembeli, dropdown status instan, dan modal rincian; 23/23 unit tests pass; tsc --noEmit pass; next build sukses (route /admin/pesanan terdaftar); pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-009-manajemen-pesanan.md.

- [x] `TASK-010` — Kartu ringkasan omzet dan laporan penjualan
  - Status: `done`
  - Workflow: `feature`
  - Fase: `phase-03`
  - Requirements: `MGT-FR-004`, `MGT-AC-004`
  - Pengalaman: `UI/screens/dashboard-admin.md`
  - Dependensi: `TASK-009`
  - Validasi: Omzet harian/mingguan/bulanan terhitung akurat hanya dari pesanan berstatus lunas; kalkulasi diverifikasi dengan data uji
  - Bukti: apps/convex/orders/public/queries.ts ditambahkan getSalesReport (menghitung omzet harian, mingguan, bulanan, total, serta agregasi buah terlaris dari pesanan LUNAS); lolos convex dev --once (Convex functions ready!); apps/app/admin/laporan/page.tsx dan apps/app/admin/page.tsx diimplementasikan dengan kartu ringkasan omzet, rata-rata belanja, tabel buah terlaris, dan transaksi lunas terbaru; 27/27 unit tests pass; tsc --noEmit pass; next build sukses (route /admin/laporan terdaftar); pemindaian UI leak bersih; spec E2E disiapkan di specs/e2e/task-010-laporan-penjualan.md.

- [x] `CHG-001` — Penambahan kolom nomor WhatsApp pada profil pengguna dan visibilitas admin serta user
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `convex`, `ui-design`
  - Fase: `phase-03`
  - Requirements: `USR-FR-001`, `USR-FR-002`, `USR-FR-003`, `USR-AC-001`, `USR-AC-002`, `USR-AC-003`
  - Pengalaman: `UI/screens/profil-pengguna.md`
  - Dependensi: `TASK-007`
  - Validasi: Kolom nomor WhatsApp tersimpan pada entitas profil pengguna; tampil di kartu informasi akun `/account`; tampil pada rincian admin; dan input tervalidasi sesuai format nomor Indonesia (08/628)
  - Bukti: Tabel userProfiles ditambahkan ke apps/convex/schema.ts; mutasi updateCurrentUserWhatsapp dan query getCurrentUser/getUserProfileByEmail diimplementasikan dan lolos convex dev --once (Convex functions ready!); helper normalisasi dan validasi nomor telepon Indonesia dibuat di apps/lib/phone-helpers.ts; komponen modal AccountWhatsappSection diimplementasikan di apps/components/account-whatsapp-form.tsx dan terintegrasi pada apps/app/(main)/account/page.tsx; 54/54 unit tests pass; tsc --noEmit pass; next build sukses; 0 kebocoran UI regex; spec E2E disiapkan di specs/e2e/account-profile-page.md.

- [x] `CHG-002` — Redesain antarmuka halaman login dan pendaftaran selaras dengan identitas merek Yura Sera dan bahasa Indonesia
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-03`
  - Requirements: `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-FR-005`, `AUTH-AC-001`, `AUTH-AC-002`, `AUTH-AC-003`, `AUTH-AC-004`
  - Pengalaman: `UI/screens/halaman-login.md`
  - Dependensi: `TASK-007`
  - Validasi: Halaman `/login` dan `/signup` menggunakan tipografi Inter, palet hijau daun Yura Sera, salinan teks bahasa Indonesia penuh, tombol Google dengan logo resmi, kontrol intip kata sandi, tautan kembali ke katalog toko, dan bebas kode teknis internal
  - Bukti: apps/components/auth-form.tsx, apps/app/login/page.tsx, apps/app/signup/page.tsx diredesain dengan tipografi Inter, palet hijau daun Yura Sera (#15803D), logo toko AppleIcon, tombol Google resmi, toggle intip kata sandi Eye/EyeOff, navigasi kembali ke katalog toko, dan lokalisasi bahasa Indonesia penuh; 51/51 unit tests pass (termasuk 7 test validasi & lokalisasi auth); tsc --noEmit pass; next build sukses (/login & /signup routes terdaftar); 0 kebocoran UI regex; spec E2E disiapkan di specs/e2e/chg-002-halaman-login.md.

- [x] `CHG-003` — Penyelarasan alur pengalihan pasca-logout langsung ke beranda toko (/) dalam kondisi tamu
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-03`
  - Requirements: `AUTH-FR-006`, `AUTH-AC-005`
  - Pengalaman: `UI/screens/profil-pengguna.md`
  - Dependensi: `CHG-002`
  - Validasi: Aksi keluar akun dari /account dan header langsung mengarahkan ke halaman Beranda (/); sesi berakhir dengan aman; header toko menampilkan status tamu dengan tombol masuk; unit test redirect logout lolos; build lolos
  - Bukti: apps/components/account-sign-out.tsx, apps/components/admin-header.tsx, apps/components/nav-user.tsx diselaraskan untuk mengalihkan sesi pasca-logout langsung ke beranda toko (/) dalam kondisi tamu; apps/tests/admin-auth.test.ts ditambahkan unit test resolvePostLogoutRedirect; 55/55 unit tests pass; tsc --noEmit pass; next build sukses; 0 kebocoran UI regex; spec E2E disiapkan di specs/e2e/account-profile-page.md.

- [x] `CHG-004` — Redesain antarmuka halaman login selaras dengan visual mockup Yura Sera (split-tone hero hijau #17603B, aksen buah #F2A33A & #C5E063, kartu sheet krem #FFFDF8)
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-03`
  - Requirements: `AUTH-FR-001`, `AUTH-FR-002`, `AUTH-FR-003`, `AUTH-FR-004`, `AUTH-AC-001`, `AUTH-AC-002`, `AUTH-AC-003`
  - Pengalaman: `UI/screens/halaman-login.md`
  - Dependensi: `CHG-002`
  - Validasi: Halaman `/login` merefleksikan layout visual mockup `Redesain Login Yura Sera.html` (hero banner hijau #17603B, lingkaran aksen buah #F2A33A & #C5E063, eyebrow limau #C5E063, headline 32px, kartu sheet #FFFDF8 dengan rounded-t 28px, input 52px rounded-14px, tombol submit hijau 54px, pembatas "atau", tombol Google "Masuk dengan Google", footer "Daftar gratis"); autentikasi email & Google berfungsi; 0 kebocoran UI teknis; unit tests lolos; build lolos
  - Bukti: apps/app/login/page.tsx dan apps/components/auth-form.tsx diredesain secara presisi mengikuti template Redesain Login Yura Sera.html; tata letak split-tone hero hijau #17603B dengan lingkaran buah #F2A33A & #C5E063, navigasi Katalog toko, eyebrow Yura Sera limau, headline 32px, sheet bawah krem #FFFDF8, input 52px dengan toggle intip kata sandi, tombol Masuk 54px #17603B, divider atau, tombol Masuk dengan Google 52px dengan logo Google 4 warna, dan footer Daftar gratis; 56/56 unit tests pass (termasuk verifikasi token salinan teks auth view); tsc --noEmit lolos tanpa error; next build sukses (rute /login terdaftar); pemindaian UI leak bersih (0 kebocoran regex kode teknis); handoff E2E disiapkan di specs/e2e/chg-004-redesain-ui-login.md.

- [x] `CHG-005` — Redesain halaman beranda dan katalog berbasis visual mockup yura-sera-homepage.html dan logo resmi logo_yurabuah.png
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `ui-design`
  - Fase: `phase-01`
  - Requirements: `KAT-FR-001`, `KAT-FR-002`, `KAT-FR-003`, `KAT-FR-005`, `KAT-FR-006`, `KAT-FR-007`, `KAT-AC-001`, `KAT-AC-002`, `KAT-AC-003`, `KAT-AC-005`
  - Pengalaman: `UI/screens/beranda-dan-katalog.md`, `UI/components/kartu-produk.md`
  - Dependensi: `TASK-002`
  - Validasi: Halaman beranda `/` merefleksikan tata letak mockup visual `yura-sera-homepage.html` dan logo `logo_yurabuah.png`; topbar adaptif, hero gradasi hangat dengan tombol aksi keemasan (#ffc928) "Belanja Sekarang", 4 kartu kategori visual (tanpa label buah import), grid produk unggulan responsif 2-5 kolom, banner promo kembar, 4 pilar keunggulan, dan footer lengkap toko; pengalihan pasca login/logout tetap pada beranda; input foto produk admin dapat mengambil file dari HP/komputer; integrasi keranjang belanja aktif; 0 kebocoran kode teknis; unit test dan build lolos
  - Bukti: apps/app/(main)/page.tsx, apps/components/site-header.tsx, dan apps/components/product-card.tsx diredesain secara presisi mengikuti template yura-sera-homepage.html dan logo resmi logo_yurabuah.png; kategori disesuaikan tanpa label buah import; alur login/logout diselaraskan agar pengguna tetap berada di beranda (/) dan dapat mengklik Akun Saya di header untuk melihat data profil akun; modal produk di apps/app/admin/produk/page.tsx dilengkapi fitur upload file foto langsung dari HP atau komputer dengan pratinjau thumbnail; 56/56 unit tests pass; tsc --noEmit lolos tanpa error; eslint lolos (0 error, 0 warning); next build sukses; pemindaian UI leak bersih (0 kebocoran regex kode teknis); handoff E2E disiapkan di specs/e2e/chg-005-redesain-beranda-katalog.md.

- [x] `CHG-006` — Pembaruan nomor kontak WhatsApp resmi toko Yura Sera menjadi 0813-7347-2368 pada seluruh titik kontak pelanggan dan konfigurasi toko
  - Status: `done`
  - Workflow: `chore`
  - Skill pendukung: `ui-design`
  - Fase: `phase-02`
  - Requirements: `TRK-FR-003`, `TRK-AC-003`
  - Pengalaman: `UI/patterns/konfirmasi-whatsapp.md`, `UI/screens/beranda-dan-katalog.md`
  - Dependensi: `CHG-005`
  - Validasi: Nomor WhatsApp resmi toko disentralisasi dan diperbarui menjadi 0813-7347-2368 (+62 813-7347-2368 / https://wa.me/6281373472368) pada konfigurasi toko, header toko, floating WhatsApp button, promo pengiriman, formulir sukses checkout, rincian pelacakan pesanan, kartu bantuan akun, dan kontak footer; seluruh unit test lolos tanpa kebocoran kode teknis; build lolos.
  - Bukti: apps/lib/site-config.ts diperbarui dengan konfigurasi sentral kontak toko (0813-7347-2368 / 6281373472368 / https://wa.me/6281373472368) dan fungsi helper getStoreWhatsappUrl; seluruh tautan wa.me toko pada apps/components/site-header.tsx, apps/app/(main)/page.tsx (promo pengiriman, tombol melayang, dan teks footer kontak), apps/app/(main)/account/page.tsx, apps/app/(main)/checkout/page.tsx, dan apps/app/(main)/pesanan/[nomorPesanan]/page.tsx telah diselaraskan; 61/61 unit tests pass (termasuk tests/site-config.test.ts); tsc --noEmit lolos tanpa error; eslint lolos (0 error, 0 warning); next build sukses; pemindaian UI leak bersih (0 kebocoran regex kode teknis); handoff E2E disiapkan di specs/e2e/chg-006-nomor-whatsapp-toko.md.

- [x] `CHG-007` — Fitur manajemen banner hero beranda mandiri di Dashboard Admin (/admin/banner) dan integrasi reaktif beranda
  - Status: `done`
  - Workflow: `feature`
  - Skill pendukung: `convex`, `ui-design`
  - Fase: `phase-03`
  - Requirements: `BAN-FR-001`, `BAN-FR-002`, `BAN-FR-003`, `BAN-AC-001`, `BAN-AC-002`, `BAN-AC-003`
  - Pengalaman: `UI/screens/dashboard-admin.md`, `UI/screens/beranda-dan-katalog.md`
  - Dependensi: `TASK-007`, `CHG-005`
  - Validasi: Halaman `/admin/banner` dapat diakses oleh admin terautentikasi; admin dapat mengunggah file foto banner dari HP atau komputer dengan pratinjau langsung; mutasi Convex menyimpan data banner; halaman beranda `/` secara otomatis menampilkan foto banner aktif dari backend; opsi pulihkan ke banner bawaan berfungsi; seluruh unit test lolos tanpa kebocoran kode teknis; build lolos.
  - Bukti: apps/convex/schema.ts ditambahkan tabel storeSettings dengan index by_key; apps/convex/settings/public/queries.ts dibuat dengan getHeroBanner dan getStoreSetting; apps/convex/settings/public/mutations.ts dibuat dengan updateHeroBanner (requireAdmin) dan resetHeroBanner; lolos npx convex dev --once (Convex functions ready!); apps/app/admin/banner/page.tsx diimplementasikan lengkap dengan pengunggah file HP/komputer, kompresi canvas cerdas, pratinjau langsung hero, tombol terapkan, dan opsi reset bawaan; apps/components/admin-header.tsx dan apps/app/admin/page.tsx ditambahkan tautan modul Banner Beranda; apps/app/(main)/page.tsx mengonsumsi query getHeroBanner secara reaktif dengan fallback gambar bawaan; 68/68 unit tests pass (termasuk tests/banner-settings.test.ts); tsc --noEmit lolos; eslint lolos (0 error, 0 warning); next build sukses (/admin/banner terdaftar); pemindaian UI leak bersih (0 kebocoran regex kode teknis); handoff E2E disiapkan di specs/e2e/chg-007-manajemen-banner-beranda.md.

## Blocker aktif

Tidak ada blocker aktif saat ini.

## Catatan keputusan

- Pembayaran menggunakan Transfer Bank Manual dan COD; tidak ada integrasi payment gateway otomatis pada Rilis 1.0.
- Ongkos kirim dikonfirmasi manual oleh admin via WhatsApp sebelum pesanan diproses.
- Pelanggan dapat belanja sebagai tamu (guest) tanpa diwajibkan membuat akun.
