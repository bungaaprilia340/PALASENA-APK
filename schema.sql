CREATE TABLE IF NOT EXISTS users(
 id SERIAL PRIMARY KEY, nama TEXT NOT NULL, angkatan TEXT, kelas TEXT, jabatan TEXT,
 username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT DEFAULT 'anggota', created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS anggota(
 id SERIAL PRIMARY KEY, user_id INT REFERENCES users(id) ON DELETE CASCADE,
 nama TEXT, angkatan TEXT, kelas TEXT, jabatan TEXT, status TEXT DEFAULT 'aktif');
CREATE TABLE IF NOT EXISTS notulensi(
 id SERIAL PRIMARY KEY, judul TEXT NOT NULL, tanggal DATE NOT NULL, tempat TEXT, peserta TEXT, isi TEXT,
 penulis_id INT REFERENCES users(id) ON DELETE SET NULL, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS dokumentasi(
 id SERIAL PRIMARY KEY, kegiatan TEXT NOT NULL, url TEXT NOT NULL, caption TEXT,
 taken_at TIMESTAMPTZ, lat DOUBLE PRECISION, lng DOUBLE PRECISION,
 user_id INT REFERENCES users(id) ON DELETE SET NULL, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS orang(
 id SERIAL PRIMARY KEY, nama TEXT NOT NULL, tipe TEXT NOT NULL, angkatan TEXT, keterangan TEXT, foto TEXT);
CREATE TABLE IF NOT EXISTS inventaris(
 id SERIAL PRIMARY KEY, nama TEXT NOT NULL, lokasi TEXT, kondisi TEXT,
 penanggung_jawab_id INT REFERENCES users(id) ON DELETE SET NULL, foto TEXT);
