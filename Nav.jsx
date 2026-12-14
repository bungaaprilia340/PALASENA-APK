'use client';
import { useEffect, useState } from 'react';
const L = [['/notulensi', 'Notulensi'], ['/dokumentasi', 'Dokumentasi'], ['/anggota', 'Anggota'], ['/pembina', 'Pembina & Alumni'], ['/inventaris', 'Inventaris']];
export default function Nav() {
  const [me, setMe] = useState(null);
  useEffect(() => { fetch('/api/auth/me').then(r => r.json()).then(setMe).catch(() => setMe({})); }, []);
  const out = async () => { await fetch('/api/auth/logout', { method: 'POST' }); location.href = '/'; };
  return (
    <nav>
      <a href="/" className="logo">Palasena</a>
      <div className="links">
        {me?.id && <>
          {L.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
          <a href="/profil">{me.nama}</a><a href="#" onClick={out}>Keluar</a></>}
        {me && !me.id && <><a href="/login">Masuk</a><a href="/register">Daftar</a></>}
      </div>
    </nav>);
}
