# Reformasi Organisasi (proyek baru)

Platform pengembangan organisasi mahasiswa. Repositori ini adalah proyek baru dan tidak memakai kode, konten, atau domain situs lama.

Status saat ini: **Fase 0 dan irisan awal Fase 1** (lihat `docs/IMPLEMENTATION_STATUS.md`). Hanya Diagnostic Engine yang berfungsi, dan hanya di sisi klien.

## Menjalankan
```
npm install
npm run dev        # http://localhost:3000
npm test           # unit test scoring engine
npm run typecheck
npm run build && npm start
```

## Stack
Next.js 16 (App Router), React 19, TypeScript strict, Zod, Vitest. Belum ada basis data, autentikasi, atau layanan berbayar.

## Struktur
- `src/lib/diagnostic/` instrumen, scoring murni, rekomendasi rule-based, penyimpanan lokal
- `src/app/` halaman: `/`, `/diagnostic`, `/diagnostic/hasil`
- `docs/` status implementasi, metodologi, arsitektur
