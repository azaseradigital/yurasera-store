# Fitur: Profil Pengguna dan Kontak WhatsApp

Dokumen spesifikasi untuk pengelolaan informasi profil akun pengguna terdaftar, pencatatan kolom kontak nomor WhatsApp, serta visibilitas nomor WhatsApp bagi pengguna dan admin toko buah Yura Sera.

## Tujuan

Melengkapi data identitas pengguna terdaftar dengan nomor WhatsApp aktif agar memudahkan verifikasi data pembeli, mempermudah koordinasi pengiriman pesanan, dan memungkinkan pengguna maupun admin melihat kontak yang terdaftar secara transparan.

## User stories

- Sebagai pengguna terdaftar, saya ingin melihat nomor WhatsApp saya tercantum di halaman profil akun saya agar saya tahu kontak mana yang terdaftar untuk keperluan belanja dan pengiriman buah.
- Sebagai pengguna terdaftar, saya ingin dapat memasukkan atau memperbarui nomor WhatsApp saya melalui formulir profil akun agar data kontak saya selalu akurat dan mutakhir.
- Sebagai admin toko, saya ingin dapat melihat nomor WhatsApp pengguna/pelanggan secara langsung pada rincian profil pengguna di panel admin agar saya dapat dengan cepat mengonfirmasi pesanan khusus atau kendala alamat tanpa harus mencarinya secara manual di tempat lain.

## Kebutuhan fungsional

- `USR-FR-001` — Sistem harus menyediakan kolom penyimpanan nomor WhatsApp (`nomorWhatsapp`) pada entitas data profil pengguna (`User`).
- `USR-FR-002` — Sistem harus menampilkan informasi nomor WhatsApp pengguna pada antarmuka halaman profil akun pengguna (`/account`) serta menyediakan kontrol untuk melengkapi atau memperbarui nomor WhatsApp tersebut.
- `USR-FR-003` — Sistem harus memungkinkan admin toko untuk melihat nomor WhatsApp pengguna pada antarmuka pengelolaan admin guna keperluan verifikasi kontak dan koordinasi operasional.

## Kriteria penerimaan

- `USR-AC-001` — Ketika pengguna membuka halaman profil akun (`/account`), kartu informasi akun menampilkan kolom "Nomor WhatsApp" dengan nomor telepon yang tersimpan, atau keterangan informatif jika belum diisi beserta aksi untuk melengkapinya.
- `USR-AC-002` — Ketika admin toko membuka informasi profil atau rincian pengguna di dashboard admin, kolom nomor WhatsApp ditampilkan dengan jelas dan dilengkapi pintasan aksi hubungi via tautan WhatsApp (`wa.me`).
- `USR-AC-003` — Sistem memvalidasi input nomor WhatsApp menggunakan standar format nomor telepon Indonesia (diawali dengan prefix `08` atau `628`, hanya berisi digit angka, dengan panjang antara 10 hingga 15 karakter).

## Edge cases

1. **Pengguna Baru Mendaftar Lewat OAuth/Email Tanpa Nomor WhatsApp**: Kolom nomor WhatsApp awal bernilai opsional (kosong). Antarmuka halaman profil menyajikan status "Belum ditambahkan" dengan tombol untuk menambahkan nomor kontak.
2. **Format Input Nomor Beragam**: Jika pengguna menginput nomor dengan tanda `+`, tanda hubung `-`, spasi, atau prefix `+62`/`08`, sistem menormalkan nomor ke format standar sebelum disimpan ke database.
3. **Pembaruan Nomor WhatsApp pada Pesanan Masa Lalu**: Pembaruan nomor WhatsApp di profil akun tidak mengubah snapshot nomor kontak WhatsApp yang sudah tersimpan pada pesanan yang telah dibuat sebelumnya.
