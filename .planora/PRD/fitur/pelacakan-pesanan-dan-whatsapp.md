# Fitur: Pelacakan Pesanan dan Integrasi WhatsApp

Dokumen spesifikasi untuk pengecekan status pesanan secara mandiri oleh pelanggan dan integrasi komunikasi langsung via WhatsApp toko buah Yura Sera.

## Tujuan

Memberikan kepastian dan rasa aman kepada pelanggan mengenai status pemrosesan buah yang dipesan, mempermudah koordinasi ongkos kirim serta konfirmasi pembayaran langsung ke WhatsApp pemilik toko.

## User stories

- Sebagai pembeli, saya ingin melacak progres pesanan saya cukup dengan memasukkan nomor pesanan atau nomor WhatsApp agar saya mengetahui apakah pesanan sudah diproses atau sedang dikirim.
- Sebagai pembeli, saya ingin dapat membuka tautan obrolan WhatsApp resmi toko dengan pesan yang sudah terisi otomatis (nomor pesanan dan ringkasan produk) agar saya tidak perlu mengetik ulang rincian belanja saya.
- Sebagai pembeli, saya ingin melihat riwayat status pesanan yang jelas: Menunggu Konfirmasi, Diproses, Dikirim, dan Selesai.

## Kebutuhan fungsional

- `TRK-FR-001` — Sistem harus menyediakan halaman pelacakan pesanan publik di mana pelanggan dapat mencari transaksi berdasarkan Nomor Pesanan yang sah.
- `TRK-FR-002` — Sistem harus menampilkan status tahapan pesanan saat ini menggunakan indikator visual progres (Menunggu Konfirmasi, Diproses, Dikirim, Selesai), beserta rincian item buah dan status pembayaran.
- `TRK-FR-003` — Sistem harus menyematkan tombol aksi WhatsApp yang secara dinamis menyusun teks format pesan konfirmasi, memuat Nomor Pesanan, Nama Pemesan, dan Total Belanja langsung ke kontak WhatsApp resmi toko Yura Sera di nomor `0813-7347-2368` (+62 813-7347-2368 / `https://wa.me/6281373472368`).

## Kriteria penerimaan

- `TRK-AC-001` — Jika nomor pesanan valid dimasukkan ke kolom pencarian pelacakan, sistem menampilkan detail lengkap pesanan, kurir/pengantar (jika ada), serta linimasa status tanpa mewajibkan login akun.
- `TRK-AC-002` — Jika nomor pesanan tidak terdaftar di sistem, antarmuka menampilkan pesan pemberitahuan yang santun dan meminta pelanggan memeriksa kembali kode pesanannya.
- `TRK-AC-003` — Menekan tombol konfirmasi WhatsApp membuka aplikasi atau web WhatsApp dengan nomor tujuan resmi toko yang benar (`0813-7347-2368` / `https://wa.me/6281373472368`) dan pesan yang telah terformat rapi sesuai data transaksi.

## Edge cases

1. **Nomor Pesanan dengan Spasi Berlebih**: Sistem secara otomatis memotong (trim) spasi sebelum mencocokkan ke database.
2. **Perangkat Tidak Memiliki Aplikasi WhatsApp**: Tautan dialihkan secara elegan ke antarmuka WhatsApp Web di peramban pengguna.
3. **Pembaruan Status Real-time**: Jika admin memperbarui status pesanan saat pelanggan membuka halaman pelacakan, sistem memperbarui indikator tahapan secara otomatis atau saat halaman disegarkan.
