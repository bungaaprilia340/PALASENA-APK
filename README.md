# Palasena – Aplikasi Monitoring Kegiatan

Next.js 14 + Neon Postgres + Vercel Blob (foto). Semua gratis di tier hobi Vercel.

## Deploy ke Vercel
1. Upload folder ini ke GitHub, lalu **Import** di vercel.com.
2. Di tab **Storage** proyek: buat/hubungkan **Neon (Postgres)** → otomatis mengisi `DATABASE_URL`.
3. Di **Storage** juga buat **Blob** → otomatis mengisi `BLOB_READ_WRITE_TOKEN`.
4. Di **Settings → Environment Variables** tambahkan `AUTH_SECRET` (teks acak panjang).
5. Buka SQL Editor Neon, jalankan isi `schema.sql` satu kali.
6. Redeploy. **Akun pertama yang mendaftar otomatis menjadi admin.**

Jadikan admin lain: `UPDATE users SET role='admin' WHERE username='namauser';`

## Lokal
`cp .env.example .env.local` (isi nilainya) → `npm i` → `npm run dev`
