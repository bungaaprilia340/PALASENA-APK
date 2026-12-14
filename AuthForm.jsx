'use client';
import { useEffect, useState } from 'react';
export default function AuthForm({ action, title, fields, button, loadMe }) {
  const [v, setV] = useState({});
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (loadMe) fetch('/api/auth/me').then(r => r.json()).then(m => setV({ nama: m.nama, username: m.username })); }, []);
  const go = async e => {
    e.preventDefault(); setErr(''); setOk(false); setBusy(true);
    try {
      const r = await fetch('/api/auth/' + action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setErr(d.error || `Server error (${r.status}). Cek DATABASE_URL dan schema.sql di Vercel.`); setBusy(false); return; }
      if (loadMe) { setOk(true); setBusy(false); return; }
      location.href = '/';
    } catch { setErr('Tidak bisa terhubung ke server.'); setBusy(false); }
  };
  return (
    <form className="modal auth" onSubmit={go}>
      <h1>{title}</h1>
      {fields.map(([k, l, t]) => (
        <label key={k} className="fld">{l}
          <input type={t || 'text'} value={v[k] ?? ''} required={!loadMe || k !== 'password'} onChange={e => setV({ ...v, [k]: e.target.value })} /></label>))}
      {err && <p className="err">{err}</p>}
      {ok && <p className="note">Profil diperbarui. Nama baru langsung tampil di semua halaman.</p>}
      <button className="btn" disabled={busy}>{busy ? 'Memproses…' : button}</button>
    </form>);
}
