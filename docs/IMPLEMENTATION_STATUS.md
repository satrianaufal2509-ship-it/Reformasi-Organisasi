# Status Implementasi (diperbarui 2026-12-07)

Status: Not started / In development / Implemented / Tested / Pilot-ready / Production-ready / Blocked

| Produk / fitur | Status | Catatan |
|---|---|---|
| 01 Diagnostic: instrumen 36 pertanyaan, 9 dimensi | Implemented | Draf proprietary, belum ditinjau ahli, belum dicocokkan dengan panduan resmi |
| 01 Diagnostic: scoring deterministik | Tested | 11 unit test lulus |
| 01 Diagnostic: simpan dan lanjutkan | Implemented | Hanya localStorage peramban; diuji manual lewat Playwright |
| 01 Diagnostic: laporan, radar, cetak PDF | Implemented | PDF lewat cetak peramban; belum ada PDF sisi server |
| 01 Diagnostic: rekomendasi | Implemented | Rule-based; modul tujuan (Academy, template) belum ada |
| 01 Diagnostic: multi-responden, verifikasi pembina, bukti terunggah, riwayat | Not started | Butuh backend |
| Autentikasi, multi-tenant, RLS, peran | Not started | Butuh keputusan basis data (lihat blocker) |
| 02-13 produk lain | Not started | |
| Lisensi, CMS admin, audit log | Not started | |

## Blocker dan keputusan yang dibutuhkan dari pemilik
1. Proyek Supabase (atau basis data lain) dan persetujuan biaya.
2. Domain dan hosting baru; persetujuan sebelum deployment apa pun.
3. Tinjauan ahli atas instrumen dan konfirmasi terhadap panduan PPK Ormawa terbaru (belum diverifikasi; lihat `REGULATORY_REFERENCE.md`).
4. Keputusan apakah brand/logo lama dipakai ulang (saat ini hanya token warna usulan).

## Pengujian
- `npm test`: 11 lulus. `npm run typecheck` dan `npm run build`: lulus.
- Playwright (layar 390 px): alur jawab, simpan otomatis, lanjutkan, hasil; tanpa horizontal overflow, tanpa error konsol.
- Belum: uji aksesibilitas penuh (WCAG), layar 360/768/1024/1440, uji keamanan, uji beban.

## Pembaruan tampilan
- Tampilan memakai sistem desain carousel (lihat docs/DESIGN_SYSTEM.md). Logika skor tidak berubah; 11 tes lulus.
- Diperiksa di 390px: tanpa overflow horizontal, tanpa galat konsol. Audit kontras penuh dan uji pembaca layar belum dilakukan.

## Fase 0 (minimal): Supabase
- `supabase/migrations/0001_init.sql`: tabel `assessments` dengan RLS (baca, simpan, hapus hanya milik sendiri). **Belum dijalankan** pada proyek Supabase mana pun.
- Masuk lewat tautan email (`/masuk`); tombol "Simpan ke akun" di halaman hasil. Tanpa env Supabase, aplikasi tetap berjalan lokal seperti sebelumnya.
- **Belum diuji terhadap Supabase sungguhan** (tidak ada kredensial di sesi ini). Hanya typecheck, build, dan mode tanpa Supabase yang diperiksa.
- Belum ada: multi-organisasi/peran, riwayat hasil di UI, hapus data dari UI, verifikasi skor di server.
- Instrumen tetap draf dan belum ditinjau ahli (keputusan pemilik). Jangan diklaim sebagai instrumen tervalidasi.

## Deploy (GitHub + Vercel)
1. Buat repo GitHub, push folder ini. 2. Impor repo di Vercel. 3. Isi env `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Di Supabase: jalankan migrasi, lalu Auth > URL Configuration, tambahkan domain `*.vercel.app` ke Redirect URLs.
