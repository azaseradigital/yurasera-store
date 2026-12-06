# Panduan Operasional: Pencadangan & Pemulihan Data (Backup & Disaster Recovery Runbook)

Dokumen ini adalah prosedur resmi operasional (*Standard Operating Procedure*) untuk pencadangan (*backup*) dan pemulihan bencana (*disaster recovery*) basis data Convex pada Toko Buah Yura Sera.

---

## 1. Sasaran Operasional (RPO & RTO)

| Parameter | Target Toko Buah Yura Sera | Penjelasan |
| :--- | :--- | :--- |
| **RPO (*Recovery Point Objective*)** | **24 Jam** | Batas maksimal toleransi data pesanan/inventaris yang boleh hilang dalam skenario bencana ekstrem adalah transaksi dalam 1 hari terakhir. |
| **RTO (*Recovery Time Objective*)** | **< 30 Menit** | Waktu maksimal yang dibutuhkan tim operasional untuk memulihkan database toko hingga online kembali. |

---

## 2. Cara Mengambil Snapshot Data (Backup)

Convex menyediakan fitur ekspor seluruh tabel data (termasuk tabel `products`, `orders`, `storeSettings`, `userProfiles`) dalam format arsip ZIP terkompresi.

### Perintah Ekspor Lokal:
Jalankan dari direktori `apps/`:

```bash
# Ekspor data dari deployment yang sedang aktif
npx convex export --path backup-yurasera-$(date +%Y%m%d).zip

# Jika mencadangkan berkas file storage (foto produk kustom / dokumen):
npx convex export --include-file-storage --path backup-yurasera-$(date +%Y%m%d).zip
```

> [!IMPORTANT]
> **Perlindungan Data Pribadi (PII):**
> Berkas snapshot `.zip` memuat data riil pelanggan (nama lengkap, nomor WhatsApp, dan alamat pengiriman).
> - Berkas `*.zip` telah dimasukkan ke dalam `.gitignore` agar tidak terunggah ke repositori GitHub publik/privat.
> - Simpan berkas cadangan di media penyimpanan terenkripsi yang aman (misalnya Google Drive / AWS S3 terproteksi sandi 2FA).

---

## 3. Jadwal Pencadangan yang Direkomendasikan

1. **Pencadangan Otomatis Bawaan Platform Convex**:
   - Convex secara otomatis menyimpan snapshot internal point-in-time recovery pada infrastruktur cloud mereka.
2. **Pencadangan Portabel Mandiri (User-Owned Copy)**:
   - **Frekuensi:** 1x setiap minggu (atau setiap hari Minggu pukul 23.00 WIB setelah rekap penjualan mingguan).
   - **Retensi Arsip:** Simpan 4 salinan snapshot bulanan terakhir. Berkas cadangan yang berusia lebih dari 90 hari dapat dihapus secara berkala.

---

## 4. Uji Coba Pemulihan Data (*Restore Drill*)

> [!WARNING]
> *"Cadangan data yang belum pernah diuji pemulihannya hanyalah sebuah harapan, bukan cadangan."*
> Lakukan simulasi pemulihan (*drill*) ke deployment percobaan sekali setiap 3 bulan untuk membuktikan bahwa data dapat dipulihkan dengan utuh.

### Prosedur Drill:
1. Pastikan Anda memiliki berkas snapshot hasil ekspor, misalnya `backup-drill.zip`.
2. Jangan pernah menguji pemulihan langsung ke deployment production!
3. Pulihkan snapshot ke deployment pengujian sementara:
   ```bash
   npx convex import backup-drill.zip --deployment oceanic-basilisk-720 --replace
   ```
4. **Verifikasi Keberhasilan (*Assert Recovery*):**
   - Periksa jumlah baris tabel `products` dan `orders` di Convex Dashboard.
   - Pastikan produk buah dan riwayat pesanan muncul lengkap.
   - *Peringatan:* Jika proses impor selesai tetapi jumlah data 0 baris, uji coba dinyatakan **GAGAL**.

---

## 5. Prosedur Darurat Pemulihan ke Produksi (*Disaster Recovery*)

Gunakan langkah ini **hanya** jika terjadi kerusakan data kritis atau kehilangan database yang tidak dapat dipulihkan melalui perbaikan kode:

1. **Umumkan Status Pemeliharaan (*Maintenance Mode*)**:
   - Pasang pengumuman singkat di web atau arahkan pelanggan untuk sementara memesan via nomor WhatsApp resmi `0813-7347-2368`.
2. **Siapkan Berkas Snapshot Terakhir**:
   - Ambil snapshot cadangan terbaru yang valid.
3. **Eksekusi Pemulihan**:
   ```bash
   npx convex import backup-terakhir.zip --replace --prod
   ```
4. **Verifikasi Data di Produksi**:
   - Buka Convex Dashboard Production.
   - Pastikan seluruh tabel aktif kembali dengan benar.
   - Buka beranda web toko dan lakukan uji coba pelacakan salah satu nomor pesanan untuk memastikan API berfungsi prima.
5. **Hapus Berkas Cadangan Lokal**:
   - Hapus salinan `.zip` dari komputer lokal setelah selesai untuk menjaga kebersihan data.
