# Model Data Konseptual — Yura Sera

Dokumen ini mendefinisikan entitas bisnis, relasi, dan aturan integritas data untuk toko buah online Yura Sera tanpa terikat pada implementasi database tertentu.

## Entitas Utama

### 1. Produk (Product)
Menyimpan informasi komoditas buah yang ditawarkan kepada pelanggan.
- **Identitas**: ID Produk (unik).
- **Atribut**:
  - `nama`: Nama buah (contoh: "Mangga Harum Manis", "Apel Fuji").
  - `kategori`: Kategori produk ("Buah Lokal", "Buah Impor", "Paket Buah").
  - `deskripsi`: Penjelasan rasa, tingkat kematangan, dan manfaat.
  - `harga`: Nilai harga satuan (Rupiah).
  - `satuan`: Satuan jual (`kg`, `gram`, `buah`, `paket`).
  - `stok`: Kuantitas stok yang tersedia dalam angka desimal atau bulat.
  - `fotoUrl`: Tautan gambar buah berkualitas tinggi.
  - `isActive`: Penanda status tayang di etalase pelanggan.

### 2. Pesanan (Order)
Menyimpan data transaksi pembelian pelanggan.
- **Identitas**: Nomor Pesanan unik (format: `YS-YYYYMMDD-XXXX`).
- **Atribut Pembeli**:
  - `namaPelanggan`: Nama lengkap penerima.
  - `nomorWhatsapp`: Nomor kontak WhatsApp yang dapat dihubungi.
  - `alamatPengiriman`: Alamat lengkap tujuan pengantaran buah.
  - `catatanPesanan`: Instruksi khusus dari pembeli (contoh: "Tolong pilihkan yang matang").
- **Atribut Transaksi**:
  - `items`: Daftar item buah, kuantitas, harga saat dibeli, dan subtotal per item.
  - `subtotal`: Total akumulasi belanja buah.
  - `ongkosKirim`: Biaya pengantaran (dikonfirmasi via WhatsApp).
  - `totalPembayaran`: Total akhir yang harus dibayar.
  - `metodePembayaran`: `TRANSFER_MANUAL` atau `COD`.
  - `statusPembayaran`: `BELUM_DIKONFIRMASI`, `LUNAS`, `DIBATALKAN`.
  - `statusPesanan`: `MENUNGGU_KONFIRMASI`, `DIPROSES`, `DIKIRIM`, `SELESAI`.
  - `waktuPesanan`: Stempel waktu saat pesanan dibuat.

### 3. Pengguna & Peran (User & Role)
Mengatur hak akses sistem dan identitas pengguna.
- **Atribut**:
  - `email`: Alamat email unik.
  - `nama`: Nama pengguna.
  - `nomorWhatsapp`: Nomor kontak WhatsApp aktif pengguna (format nomor Indonesia: `08xx` atau `628xx`, opsional saat registrasi, dapat diperbarui).
  - `role`: Peran pengguna (`admin` untuk pemilik/staf toko, `customer` untuk pelanggan terdaftar).

### 4. Pengaturan Toko & Banner Beranda (StoreSettings)
Menyimpan konfigurasi tampilan toko dan media hero banner yang dikelola admin.
- **Atribut**:
  - `key`: Kunci konfigurasi unik (contoh: `"hero_banner"`).
  - `imageUrl`: Tautan gambar atau data gambar banner aktif.
  - `updatedAt`: Stempel waktu terakhir pembaruan oleh admin.
  - `updatedBy`: ID atau email admin yang memperbarui banner.

## Aturan Integritas Data

1. **Konsistensi Perhitungan**: Total pembayaran harus selalu bernilai tepat sama dengan `subtotal + ongkosKirim`.
2. **Pencatatan Riwayat Harga**: Harga produk di dalam entitas item pesanan dikunci pada saat pesanan dibuat (snapshot price), sehingga perubahan harga produk di kemudian hari tidak mempengaruhi pesanan lama.
3. **Pencadangan Stok**: Pengurangan stok terjadi ketika pesanan dibuat atau diproses, dan dikembalikan ke stok aktif jika pesanan dibatalkan oleh admin.
4. **Validasi Status Pembayaran**: Pesanan tidak dapat ditandai sebagai `SELESAI` kecuali jika status pembayarannya telah dinyatakan `LUNAS` atau metode pembayarannya adalah `COD` yang telah diserahterimakan.
