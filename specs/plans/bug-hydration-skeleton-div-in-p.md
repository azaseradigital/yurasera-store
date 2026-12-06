# Rencana Perbaikan: Bug Hydration Error (`<div>` inside `<p>`)

## 1. Identifikasi dan Klasifikasi Masalah

- **Intent**: Bug Fix
- **Backend Convex**: Tidak ada (murni komponen frontend UI/DOM nesting).
- **Frontend UI**: Ya, mengubah elemen wrapper statistik di halaman Admin Dashboard dan Laporan dari `<p>` menjadi `<div>`.
- **Integrasi Pihak Ketiga**: Tidak ada.

---

## 2. Deskripsi Masalah

### Expected Behavior
Halaman Admin Dashboard (`/admin`) dan Laporan (`/admin/laporan`) merender kartu metrik statistik dan placeholder loading (`Skeleton`) tanpa memicu error atau peringatan pada console browser.

### Actual Behavior
Muncul console error hydration pada browser saat membuka `/admin`:
```
In HTML, <div> cannot be a descendant of <p>.
This will cause a hydration error.
...
    at div (<anonymous>:null:null)
    at Skeleton (components/ui/skeleton.tsx:5:5)
    at AdminDashboardPage (app/admin/page.tsx:126:69)
```

### Impact
Konsol browser dipenuhi hydration error, menyebabkan React melakukan de-optimasi rendering SSR ke client-side re-render pada node tersebut.

---

## 3. Investigasi & Bukti Akar Masalah (Root Cause)

1. Komponen `Skeleton` (`components/ui/skeleton.tsx`) merender elemen HTML `<div>`:
   ```tsx
   function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
     return (
       <div
         data-slot="skeleton"
         className={cn("animate-pulse rounded-none bg-muted", className)}
         {...props}
       />
     )
   }
   ```
2. Pada file `apps/app/admin/page.tsx` (baris 125, 149, 167) dan `apps/app/admin/laporan/page.tsx` (baris 104, 120, 136, 152, 170, 184), komponen `<Skeleton>` dimasukkan sebagai anak langsung dari tag `<p>`:
   ```tsx
   <p className="mt-3 text-2xl font-black tracking-tight text-foreground">
     {salesReport ? formatRupiah(salesReport.omzetHariIni) : <Skeleton className="h-8 w-28" />}
   </p>
   ```
3. Berdasarkan spesifikasi HTML (W3C), elemen `<p>` hanya boleh berisi *phrasing content* (inline). Elemen *block* seperti `<div>` dilarang berada di dalam `<p>`. Saat parser HTML browser menemukan `<div>`, tag `<p>` otomatis ditutup paksa sebelum `<div>`, mengakibatkan pohon DOM browser tidak sinkron dengan Virtual DOM React.

---

## 4. Ruang Lingkup (Scope)

### In-Scope
- Mengubah pembungkus nilai metrik dari `<p>` menjadi `<div>` di `apps/app/admin/page.tsx`.
- Mengubah pembungkus nilai metrik dari `<p>` menjadi `<div>` di `apps/app/admin/laporan/page.tsx`.
- Menambahkan regression test untuk memastikan tidak ada komponen `Skeleton` yang diletakkan langsung di dalam tag `<p>` di file-file aplikasi.

### Out-of-Scope
- Tidak mengubah gaya visual/CSS (kelas Tailwind tetap dipertahankan).
- Tidak mengubah backend Convex atau skema data.
- Tidak mengubah file komponen dasar `skeleton.tsx`.

---

## 5. Rencana Perbaikan (Repair Tasks)

1. **`apps/app/admin/page.tsx`**:
   - Ganti `<p className="mt-3 text-2xl font-black tracking-tight text-foreground">` dengan `<div className="mt-3 text-2xl font-black tracking-tight text-foreground">` pada 3 kartu metrik ringkasan (Omzet Hari Ini, Pesanan Masuk, Kondisi Inventaris).
2. **`apps/app/admin/laporan/page.tsx`**:
   - Ganti `<p className="mt-3 text-2xl font-black tracking-tight text-foreground">` dengan `<div className="mt-3 text-2xl font-black tracking-tight text-foreground">` pada 4 kartu omzet (Hari Ini, Mingguan, Bulanan, Total).
   - Ganti `<p className="text-xl font-bold text-foreground">` dengan `<div className="text-xl font-bold text-foreground">` pada 2 kartu metrik performa (Transaksi Lunas, Rata-rata Nilai Belanja).
3. **Regression Test**:
   - Tambahkan unit/regression test di `apps/tests/dom-nesting-hydration.test.ts` untuk memindai file TSX dan memastikan tidak ada pola `<p[^>]*>[^<]*<Skeleton` atau sejenisnya.

---

## 6. Testing Strategy & Validation

- **Regression Test**: `node --test tests/**/*.test.ts`
- **TypeScript & Build Check**: `npm run build` / `npx tsc --noEmit`
- **E2E Assessment**: `Not needed` (Defek adalah validasi semantik HTML DOM nesting yang sepenuhnya terbukti dan terlindungi melalui pengujian AST / pattern regression test dan build static check).

---

## 7. Acceptance Criteria

- [x] Tidak ada tag `Skeleton` di dalam tag `<p>` pada `apps/app/admin/page.tsx` dan `apps/app/admin/laporan/page.tsx`.
- [x] Tampilan dan gaya visual tetap identik karena menggunakan kelas Tailwind yang sama.
- [x] Seluruh suite test lulus tanpa error.
