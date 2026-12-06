# Panduan Operasional: Konfigurasi Domain Kustom & Deployment Produksi

Dokumen panduan teknis untuk mengarahkan domain toko kustom (misal: `yurasera.id`) ke aplikasi Next.js & backend Convex, checklist variabel lingkungan produksi, dan pemantauan batas kuota layanan.

---

## 1. Arsitektur Deployment Toko Yura Sera

```text
┌─────────────────────────────────┐
│     Pelanggan / Pengunjung      │
└────────────────┬────────────────┘
                 │ (HTTPS)
                 ▼
┌─────────────────────────────────┐
│  Next.js Frontend (Vercel/Node) │  --> Melayani rute / (Katalog), /checkout, /admin
│    Domain: https://yurasera.id  │
└────────────────┬────────────────┘
                 │ (Real-time WebSocket & HTTPS API)
                 ▼
┌─────────────────────────────────┐
│     Convex Cloud Backend        │  --> Database reaktif, mutasi inventaris, pesanan, auth
│  Deployment: yura-buah-segar-prod│
└─────────────────────────────────┘
```

---

## 2. Checklist Variabel Lingkungan Produksi (*Production Environment Variables*)

Pastikan variabel-variabel berikut telah disetel pada pengaturan hosting Next.js (misalnya Vercel / Netlify / VPS) dan Convex Dashboard sebelum meluncurkan ke publik:

### A. Pengaturan Hosting Frontend (Next.js):

| Nama Variabel | Contoh Nilai | Keterangan |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_CONVEX_URL` | `https://peaceful-tiger-123.convex.cloud` | URL deployment Convex Production Anda (dapat dilihat di dashboard Convex). |
| `BETTER_AUTH_SECRET` | *(string acak minimal 32 karakter)* | Kunci enkripsi sesi otentikasi login admin/pengguna. Hasilkan dengan `openssl rand -base64 32`. |
| `BETTER_AUTH_URL` | `https://yurasera.id` | **Wajib:** Domain utama produksi toko agar cookie sesi login terikat dengan aman. |
| `NEXT_PUBLIC_SITE_URL` | `https://yurasera.id` | URL dasar untuk tautan kanonikal dan berbagi media sosial. |

### B. Pengaturan Backend (Convex Dashboard Environment Variables):

Buka **Convex Dashboard > Settings > Environment Variables**, pastikan variabel ini terdaftar:

| Nama Variabel | Nilai Rekomendasi | Keterangan |
| :--- | :--- | :--- |
| `ADMIN_EMAILS` | `azalitrusa@gmail.com,admin@yurasera.id` | Daftar email pemilik toko yang selalu memiliki akses admin dan tidak dapat dicabut. Admin tambahan dapat diangkat/dicabut oleh admin lewat halaman **Kelola Admin** (`/admin/pengguna`). |
| `SITE_URL` | `https://yurasera.id` | Domain frontend yang diizinkan untuk verifikasi otentikasi. |

---

## 3. Konfigurasi DNS Custom Domain di Registrar (Cloudflare, Niagahoster, Domainesia, dsb.)

Untuk menghubungkan domain yang sudah Anda miliki (contoh: `yurasera.id`):

### Jika Menggunakan Vercel:
1. Buka **Vercel Project Dashboard > Settings > Domains**.
2. Masukkan nama domain: `yurasera.id` dan `www.yurasera.id`.
3. Tambahkan DNS record pada registrar/DNS manager Anda:

| Tipe | Nama / Host | Nilai / Value | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` (root domain) | `76.76.21.21` | Otomatis / 3600 |
| **CNAME** | `www` | `cname.vercel-dns.com` | Otomatis / 3600 |

### Verifikasi Propagasi DNS:
Jalankan di terminal untuk memeriksa apakah DNS telah mengarah dengan benar:
```bash
# Di Linux/macOS
dig +short yurasera.id

# Di Windows PowerShell
Resolve-DnsName yurasera.id
```

> [!NOTE]
> Propagasi DNS umumnya memerlukan waktu antara 5 menit hingga maksimal 24 jam tergantung penyedia DNS Anda. Sertifikat SSL/TLS (HTTPS) akan diterbitkan secara otomatis dan gratis.

---

## 4. Rebinding Auth Origin (Penting!)

Saat beralih dari domain pengembangan (`localhost:3000` atau dev deployment) ke domain resmi (`https://yurasera.id`):
1. Perbarui nilai `BETTER_AUTH_URL` di environment variable hosting menjadi `https://yurasera.id`.
2. Jika menggunakan login OAuth Google (opsional di masa depan):
   - Daftarkan URL callback `https://yurasera.id/api/auth/callback/google` pada Google Cloud Console Credentials.
3. Jalankan redeploy frontend setelah variabel diubah.

---

## 5. Pemantauan Kuota Layanan & Biaya (Convex Limits)

Aplikasi Toko Buah Yura Sera dibangun secara efisien di atas platform Convex:

| Fitur | Batas Kuota Paket Gratis (Convex Starter) | Tips Optimasi Toko Buah Yura Sera |
| :--- | :--- | :--- |
| **Panggilan Fungsi / Bulan** | 1.000.000 panggilan | Katalog buah menggunakan caching reaktif dan query terindeks (`by_kategori`, `by_nomorPesanan`), hemat panggilan. |
| **Penyimpanan Database** | 500 MB data teks | Sangat cukup untuk menampung puluhan ribu produk dan riwayat transaksi pesanan. |
| **Penyimpanan Berkas Foto** | 1 GB file storage | Foto banner dan buah otomatis dikompresi di sisi browser sebelum diunggah. |
| **Bandwidth** | 10 GB / bulan | Cukup untuk melayani operasional toko buah lokal harian. |

> [!TIP]
> **Cara Memantau Kesehatan & Biaya:**
> Buka **Convex Dashboard > Insights** secara berkala (misal seminggu sekali) untuk memantau:
> 1. Jumlah pembacaan dokumen (*read volume*).
> 2. Peringatan limit baca atau konflik transaksi (*OCC contention*).
> 3. Laporan performa fungsi yang lambat.
