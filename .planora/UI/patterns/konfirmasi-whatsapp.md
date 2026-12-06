# Pola Interaksi: Konfirmasi dan Komunikasi WhatsApp — Yura Sera

Spesifikasi pola integrasi komunikasi langsung antara pembeli dan pemilik toko buah online Yura Sera melalui WhatsApp.

## 1. Pembuatan Teks Pesan Otomatis (Pre-filled Message)

Setelah pesanan dibuat, sistem menyajikan tombol utama "Kirim Bukti / Konfirmasi ke WhatsApp". Menekan tombol ini akan membuka tautan `https://wa.me/6281373472368` dengan parameter pesan yang telah disiapkan secara otomatis:

```text
Halo Admin Yura Sera, saya ingin konfirmasi pesanan:
Nomor Pesanan: YS-20261024-0012
Nama: Budi Santoso
Total Belanja: Rp 85.000 (belum termasuk ongkir)
Metode: Transfer Manual

Mohon info total ongkos kirim ke alamat saya. Terima kasih!
```

## 2. Status dan Penanganan Respons

- **Nomor Kontak Resmi**: Nomor WhatsApp resmi toko Yura Sera untuk seluruh kanal komunikasi (header, banner promo, tombol melayang, konfirmasi checkout, dan bantuan akun) adalah `0813-7347-2368` (format tautan direct chat: `https://wa.me/6281373472368`, tampilan: `+62 813-7347-2368` atau `0813-7347-2368`).
- **Tombol WhatsApp Mengambang (Floating Action Button)**: Tersedia di sudut kanan bawah setiap halaman publik agar pelanggan dapat bertanya seputar ketersediaan buah sewaktu-waktu dan langsung mengarah ke `https://wa.me/6281373472368`.
- **Peralihan Aplikasi yang Mulus**: Jika dibuka dari peramban ponsel, tautan langsung mengarahkan ke aplikasi WhatsApp resmi. Jika dibuka dari peramban desktop, tautan mengarahkan ke WhatsApp Web.
