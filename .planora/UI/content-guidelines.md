# Panduan Konten dan Bahasa Antarmuka — Yura Sera

Panduan gaya bahasa, nada bicara (*tone of voice*), dan higienitas salinan antarmuka pengguna untuk toko buah online Yura Sera.

## 1. Nada Bicara (Tone of Voice)

- **Ramah & Menyegarkan**: Menyambut pelanggan dengan bahasa Indonesia yang hangat, bersahabat, dan mudah dipahami oleh semua kalangan keluarga.
- **Transparan & Jelas**: Memberikan rincian harga, satuan ukur (kg, gram, buah, paket), dan ongkos kirim tanpa ada biaya tersembunyi.
- **Informatif**: Menjelaskan karakteristik buah, rasa (manis, legit, asam segar), serta tingkat kematangan buah secara jujur.

## 2. Klausul Wajib: Pemisahan Metadata vs Salinan UI (UI Copy Hygiene)

> **Pemisahan Metadata Developer dan Salinan UI (UI Copy Hygiene)**:
> Antarmuka aplikasi dan panduan pengguna (docs) ditujukan untuk pemilik usaha dan staf gerai / pengguna akhir. Seluruh kode pelacakan PRD, kode fitur, ID layar, penomoran urutan wireframe, dan nomor fase dilarang keras muncul dalam label, badge, placeholder, toast, modal, maupun teks panduan.

### Aturan Penulisan Elemen Antarmuka:
- **Label Tombol**: Gunakan kata kerja langsung yang jelas, contoh: `Tambah ke Keranjang`, `Beli Sekarang`, `Lanjut ke Pembayaran`, `Konfirmasi Pesanan via WhatsApp`.
- **Status Stok**: Gunakan label sederhana, contoh: `Stok Tersedia`, `Stok Menipis (sisa 3 kg)`, `Habis`. Jangan mencantumkan ID variabel kode.
- **Status Pesanan**: Gunakan sebutan baku yang mudah dipahami: `Menunggu Konfirmasi`, `Sedang Diproses`, `Sedang Dikirim`, `Selesai`.
- **Pesan Kesalahan Formulir**: Berikan petunjuk solutif, contoh: "Silakan masukkan nomor WhatsApp yang masih aktif untuk koordinasi pengiriman" alih-alih "Error 400: Invalid field".

## 3. Format Penulisan Mata Uang dan Angka

- Penulisan harga menggunakan format standar Indonesia: `Rp 25.000` dengan spasi setelah "Rp" dan titik sebagai pemisah ribuan.
- Penulisan satuan dicantumkan jelas: `/ kg`, `/ 500 gram`, `/ butir`, atau `/ paket`.
- Nomor pesanan ditampilkan dengan huruf kapital dan tanda hubung: `YS-20261024-0012`.
