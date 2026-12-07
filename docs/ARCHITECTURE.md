# Arsitektur (Fase 0)

Modular monolith Next.js. Logika domain berupa fungsi murni di `src/lib/<domain>/` agar dapat dipakai ulang di server nanti.

Keputusan saat ini:
- Scoring berjalan di klien karena belum ada backend. Ini tidak aman untuk hasil resmi atau terverifikasi; saat backend ada, skor final wajib dihitung ulang di server.
- Data hanya di localStorage, divalidasi Zod saat dibaca. Tidak ada data pribadi dikirim ke mana pun.
- Warna lewat CSS variable (token semantik) di `src/app/globals.css`.

Rencana berikutnya: Postgres dengan RLS, autentikasi, tabel tenant dan asesmen, lalu penyimpanan hasil di server.
