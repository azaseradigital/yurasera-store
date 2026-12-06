# Fitur: Manajemen Banner Hero Beranda di Dashboard Admin

Dokumen spesifikasi untuk pengelolaan banner foto utama (*hero banner*) pada halaman depan toko buah Yura Sera secara mandiri oleh admin.

## Tujuan

Memberikan keleluasaan penuh kepada pemilik toko dan staf pengelola untuk memperbarui foto promosi atau display buah segar pada bagian utama beranda (*hero section*) langsung dari peramban ponsel atau komputer tanpa memerlukan perubahan kode program.

## User stories

- Sebagai admin, saya ingin membuka menu pengelolaan banner di panel admin agar dapat melihat foto banner beranda yang saat ini sedang aktif.
- Sebagai admin, saya ingin mengunggah foto buah baru dari memori HP atau komputer dengan pratinjau instan sebelum disimpan.
- Sebagai admin, saya ingin menyimpan foto banner baru dan melihat hasilnya langsung diperbarui di halaman beranda toko secara seketika (*real-time*).
- Sebagai admin, saya ingin memiliki opsi untuk mengembalikan foto banner ke gambar bawaan (*default*) jika diperlukan.

## Kebutuhan fungsional

- `BAN-FR-001` — Sistem harus menyediakan antarmuka bagi admin terautentikasi untuk mengunggah dan memperbarui foto banner hero beranda toko.
- `BAN-FR-002` — Sistem harus menyimpan konfigurasi banner aktif (berupa URL gambar atau data base64 terenkripsi) pada database backend Convex.
- `BAN-FR-003` — Halaman depan (beranda) harus memuat data banner hero dari Convex secara reaktif, serta menampilkan gambar bawaan yang estetik jika belum ada banner kustom yang diunggah.

## Kriteria penerimaan

- `BAN-AC-001` — Admin dapat memilih berkas gambar (JPG, PNG, WebP) dari perangkat, melihat pratinjau gambar, dan menyimpannya melalui tombol aksi.
- `BAN-AC-002` — Setelah disimpan, pengunjung beranda (`/`) melihat foto banner baru tersebut di dalam bingkai hero section lengkap dengan badge artistik "Segar Alami Berkualitas".
- `BAN-AC-003` — Pengguna tanpa hak akses admin ditolak saat mencoba melakukan mutasi perubahan foto banner.

## Edge cases

1. **Berkas Gambar Terlalu Besar**: Sistem melakukan kompresi atau membatasi ukuran maksimal unggahan (maksimal 2MB) agar performa loading beranda tetap gesit.
2. **Ketiadaan Data Banner Kustom**: Jika koleksi database banner belum diisi atau dikosongkan, beranda secara otomatis beralih menggunakan gambar default resolusi tinggi tanpa menghasilkan tampilan kosong atau error.
