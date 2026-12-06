# Rencana Deployment: Cloudflare & Convex Production [yura-buah-segar]

Dokumen perencanaan dan panduan teknis untuk deployment Toko Buah Yura Sera ke **Cloudflare** (Frontend Next.js) dan **Convex Production** (Backend Reaktif).

> [!IMPORTANT]
> **Status Tindakan:** HANYA PERENCANAAN. Tidak ada perintah deployment (`npx convex deploy`, `wrangler deploy`, atau perubahan live) yang dijalankan hingga rencana ini disetujui secara eksplisit oleh Anda.

---

## 1. Identifikasi Target Deployment

| Komponen | Target | Keterangan |
| :--- | :--- | :--- |
| **Backend** | Convex Production Project: `yura-buah-segar` (Team: `azali`) | Database reaktif, mutasi inventaris, pesanan, dan auth helpers |
| **Frontend** | Cloudflare Pages / Workers (Next.js 16) | Menyajikan katalog buah, checkout, pelacakan, dan panel admin |
| **Repositori** | `https://github.com/azasera/yurabuah.git` (Branch: `main`) | Kode sumber siap deploy (114 unit test lulus) |

---

## 2. Analisis Teknis & Kompatibilitas Next.js 16 di Cloudflare

Aplikasi menggunakan **Next.js 16.3.5** dan **React 19.2.4** dengan fitur:
- Route Handlers (`/api/auth/[...all]`) untuk Better Auth.
- Server-side cookie check (`isAuthenticated()` di `apps/lib/auth-server.ts`).
- Server Actions & Dynamic Client components.

### Pilihan Arsitektur Cloudflare:

#### Opsi A: Cloudflare Pages + OpenNext (`@opennextjs/cloudflare`) — *Rekomendasi Resmi Cloudflare*
- **Kelebihan:** Aplikasi Next.js berjalan sepenuhnya di jaringan edge Cloudflare global dengan runtime `nodejs_compat`.
- **Perubahan yang diperlukan:**
  1. Menambahkan devDependencies: `@opennextjs/cloudflare` dan `wrangler`.
  2. Membuat berkas konfigurasi `apps/wrangler.jsonc` dan `apps/open-next.config.ts`.
  3. Menambahkan script build: `"build:worker": "opennextjs-cloudflare build"`.
- **Kesesuaian:** Sangat cocok jika Anda ingin seluruh hosting frontend berada di akun Cloudflare Anda.

#### Opsi B: Cloudflare sebagai DNS + CDN Proxy (Hosting di Vercel/Node Server)
- **Kelebihan:** 0 perubahan kode atau konfigurasi; fitur Next.js 16 berjalan 100% native; Cloudflare tetap melindungi domain dengan DNS, WAF, DDoS protection, caching CDN, dan SSL gratis.
- **Kesesuaian:** Cocok jika Anda hanya ingin domain `yurasera.id` dikelola melalui Cloudflare DNS.

---

## 3. Rincian Perubahan yang Diperlukan (Untuk Opsi A - Cloudflare Pages)

Jika memilih Opsi A (Hosting penuh di Cloudflare Pages), perubahan berkas berikut yang akan dibuat di repositori:

### 1. Penambahan Dependensi di `apps/package.json`
```json
"devDependencies": {
  "@opennextjs/cloudflare": "^0.5.0",
  "wrangler": "^3.111.0"
}
```

### 2. Berkas Konfigurasi `apps/wrangler.jsonc`
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "main": ".open-next/worker.js",
  "name": "yura-buah-segar",
  "compatibility_date": "2024-12-30",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS"
  }
}
```

### 3. Berkas Konfigurasi `apps/open-next.config.ts`
```ts
import type { OpenNextConfig } from "@opennextjs/cloudflare"

const config: OpenNextConfig = {
  default: {
    override: {
      wrapper: "cloudflare-node",
      converter: "edge",
      incrementalCache: "dummy",
      tagCache: "dummy",
      queue: "dummy",
    },
  },
}

export default config
```

### 4. Penambahan Script di `apps/package.json`
```json
"scripts": {
  "build:cf": "opennextjs-cloudflare build",
  "preview:cf": "opennextjs-cloudflare build && wrangler dev"
}
```

---

## 4. Checklist Variabel Lingkungan (*Environment Variables*)

Sebelum deployment diaktifkan, variabel berikut harus disiapkan:

### A. Di Convex Production (Disetel via Convex Dashboard atau CLI):
```bash
# Perintah saat eksekusi nanti (memerlukan persetujuan Anda):
npx convex env set ADMIN_EMAILS "azalitrusa@gmail.com,admin@yurasera.id" --prod
npx convex env set SITE_URL "https://yura-buah-segar.pages.dev" --prod
npx convex env set BETTER_AUTH_SECRET "<secret_key_32_karakter>" --prod
```

### B. Di Cloudflare Pages Settings > Environment Variables:
| Variabel | Nilai | Tujuan |
| :--- | :--- | :--- |
| `NODE_VERSION` | `20` | Memastikan Cloudflare menggunakan Node 20 saat proses build |
| `NEXT_PUBLIC_CONVEX_URL` | `https://<prod-deployment>.convex.cloud` | Endpoint API reaktif Convex Production |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | `https://<prod-deployment>.convex.site` | Endpoint HTTP actions Convex Production |
| `NEXT_PUBLIC_SITE_URL` | `https://yura-buah-segar.pages.dev` (atau domain kustom) | URL kanonikal toko |
| `BETTER_AUTH_SECRET` | *(string acak 32 karakter yang sama dengan Convex)* | Kunci enkripsi sesi login Better Auth |
| `BETTER_AUTH_URL` | `https://yura-buah-segar.pages.dev` (atau domain kustom) | Origin callback otentikasi |
| `ADMIN_EMAILS` | `azalitrusa@gmail.com,admin@yurasera.id` | Daftar admin resmi |

---

## 5. Urutan Eksekusi Bertahap (Setelah Persetujuan)

```text
Langkah 1: Setup Konfigurasi Cloudflare OpenNext di Repositori
       │   └── Pasang @opennextjs/cloudflare, wrangler, wrangler.jsonc
       │   └── Uji build lokal (`npm run build:cf`) sampai 100% sukses
       ▼
Langkah 2: Deployment Backend Convex Production
       │   └── Validasi target: yura-buah-segar (production)
       │   └── Set env vars di Convex Production (ADMIN_EMAILS, BETTER_AUTH_SECRET)
       │   └── Jalankan `npx convex deploy`
       │   └── Dapatkan URL Convex Production resmi
       ▼
Langkah 3: Seeding Data Awal di Convex Production
       │   └── Jalankan seed katalog buah awal (`seedInitialProducts`)
       ▼
Langkah 4: Deployment Frontend ke Cloudflare Pages
       │   └── Hubungkan GitHub ke Cloudflare Pages atau deploy via Wrangler
       │   └── Konfigurasi environment variables di Cloudflare
       │   └── Deploy dan verifikasi URL live
       ▼
Langkah 5: Rebind Auth Origin & Uji Coba E2E Live
       │   └── Update SITE_URL & BETTER_AUTH_URL dengan domain live Cloudflare
       │   └── Verifikasi alur: Buka katalog -> Masuk keranjang -> Checkout -> Cek pelacakan
       └── Verifikasi login admin di rute /login -> /admin
```
