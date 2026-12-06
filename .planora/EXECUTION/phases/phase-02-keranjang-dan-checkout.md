# Fase 02: Keranjang Belanja dan Alur Checkout — Yura Sera

Fase implementasi pengelolaan keranjang belanja, penyesuaian kuantitas, formulir pemesanan tanpa akun (*guest checkout*), dan integrasi konfirmasi WhatsApp.

## Hasil

Pelanggan dapat memasukkan buah pilihan ke keranjang, menyesuaikan kuantitas, mengisi data pengiriman (Nama, WhatsApp, Alamat), memilih metode pembayaran (Transfer / COD), menerima Nomor Pesanan resmi, dan langsung terhubung ke WhatsApp toko.

## Dependensi

- Ketersediaan katalog produk aktif dari [phase-01-fondasi-dan-katalog.md](phase-01-fondasi-dan-katalog.md).

## Referensi requirement dan pengalaman

- Requirement PRD: `ORD-FR-001`, `ORD-FR-002`, `ORD-FR-003`, `ORD-FR-004`, `ORD-FR-005`, `TRK-FR-001`, `TRK-FR-002`, `TRK-FR-003`, `ORD-AC-001`, `ORD-AC-002`, `ORD-AC-003`, `ORD-AC-004`, `ORD-AC-005`, `TRK-AC-001`, `TRK-AC-002`, `TRK-AC-003`
- Panduan Layar: [UI/screens/keranjang-dan-checkout.md](../../UI/screens/keranjang-dan-checkout.md), [UI/screens/pelacakan-pesanan.md](../../UI/screens/pelacakan-pesanan.md)
- Komponen UI: [UI/components/keranjang-sheet.md](../../UI/components/keranjang-sheet.md), [UI/patterns/alur-checkout-guest.md](../../UI/patterns/alur-checkout-guest.md), [UI/patterns/konfirmasi-whatsapp.md](../../UI/patterns/konfirmasi-whatsapp.md)

## Workflow eksekusi

- `feature` untuk implementasi mutasi Convex pesanan, validasi formulir, dan pelacakan pesanan.
- `ui-design` untuk drawer keranjang belanja, formulir checkout ringkas, dan stepper linimasa status.

## Pekerjaan

1. Membangun state keranjang belanja lokal dengan kalkulasi subtotal otomatis dan proteksi kuantitas terhadap stok maksimum.
2. Mengembangkan antarmuka drawer keranjang belanja interaktif (`keranjang-sheet`).
3. Mengembangkan formulir checkout tanpa akun dengan validasi nomor WhatsApp Indonesia dan alamat pengiriman.
4. Membuat mutasi backend Convex untuk menyimpan pesanan baru dengan nomor unik (`YS-YYYYMMDD-XXXX`), status pembayaran awal 'Belum Dikonfirmasi', dan status pesanan 'Menunggu Konfirmasi'.
5. Menghubungkan tombol konfirmasi WhatsApp otomatis pada layar sukses dan menyediakan halaman pelacakan status pesanan publik dengan nomor tujuan resmi toko 0813-7347-2368.

## Kriteria keluar

- Pengguna dapat menyelesaikan alur belanja dari keranjang hingga layar sukses dalam waktu < 2 menit.
- Nomor pesanan berhasil tersimpan di database dan kuantitas stok produk terpotong/tercadang secara akurat.
- Tombol WhatsApp menyusun draf pesan rincian pesanan dengan format yang rapi dan benar mengarah ke nomor resmi toko 0813-7347-2368 (https://wa.me/6281373472368).
