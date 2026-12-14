'use client';
import { useEffect, useState } from 'react';
import { stampUpload, plainUpload } from '@/lib/client';

export default function Crud({ res, fields, titleKey, meta = [], groupBy, adminOnly, extra, addLabel = 'Tambah data' }) {
  const [items, setItems] = useState([]);
  const [me, setMe] = useState(null);
  const [opts, setOpts] = useState({});
  const [f, setF] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const load = () => fetch('/api/' + res).then(r => (r.ok ? r.json() : [])).then(setItems);
  useEffect(() => {
    load();
    fetch('/api/auth/me').then(r => r.json()).then(setMe);
    fields.filter(x => x.src).forEach(x => fetch(x.src).then(r => r.json()).then(o => setOpts(p => ({ ...p, [x.k]: o }))));
  }, []);

  if (me && !me.id) return <p className="note">Silakan <a href="/login">masuk</a> untuk membuka halaman ini.</p>;
  const w = me && (!adminOnly || me.role === 'admin');
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));

  const pick = async (x, file) => {
    if (!file) return;
    setBusy(true); setErr('');
    try {
      if (x.stamp) { const d = await stampUpload(file); setF(p => ({ ...p, [x.k]: d.url, taken_at: d.taken_at, lat: d.lat, lng: d.lng })); }
      else set(x.k, await plainUpload(file));
    } catch { setErr('Unggah foto gagal. Coba lagi.'); }
    setBusy(false);
  };
  const save = async e => {
    e.preventDefault(); setErr('');
    const miss = fields.find(x => x.type === 'image' && x.req && !f[x.k]);
    if (miss) return setErr(`Tambahkan ${miss.label.toLowerCase()} dulu`);
    setBusy(true);
    const r = await fetch(`/api/${res}${f.id ? '?id=' + f.id : ''}`, { method: f.id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
    setBusy(false);
    if (!r.ok) return setErr((await r.json()).error || 'Gagal menyimpan');
    setF(null); load();
  };
  const del = async id => { if (confirm('Hapus data ini?')) { await fetch(`/api/${res}?id=${id}`, { method: 'DELETE' }); load(); } };

  const groups = {};
  items.forEach(i => (groups[groupBy ? i[groupBy] || '-' : ''] ||= []).push(i));
  const img = fields.find(x => x.type === 'image');

  const input = x => {
    const v = f[x.k] ?? '';
    if (x.type === 'textarea') return <textarea rows={7} value={v} required={x.req} onChange={e => set(x.k, e.target.value)} />;
    if (x.type === 'select') return (
      <select value={v} required={x.req} onChange={e => set(x.k, e.target.value)}>
        <option value="">-- pilih --</option>
        {(x.options || []).map(o => <option key={o}>{o}</option>)}
        {(opts[x.k] || []).map(o => <option key={o.id} value={o.id}>{o.nama}</option>)}
      </select>);
    if (x.type === 'image') return (
      <div>
        {v && <img className="prev" src={v} alt="" />}
        <label className="btn alt">{v ? 'Ambil ulang' : 'Ambil foto'}
          <input hidden type="file" accept="image/*" capture="environment" onChange={e => pick(x, e.target.files[0])} /></label>{' '}
        <label className="btn alt">{v ? 'Ganti dari galeri' : 'Upload dari galeri'}
          <input hidden type="file" accept="image/*" onChange={e => pick(x, e.target.files[0])} /></label>
        {x.stamp && <small> Foto otomatis diberi stempel waktu & lokasi.</small>}
      </div>);
    return <input type={x.type || 'text'} value={v} required={x.req} onChange={e => set(x.k, e.target.value)} />;
  };

  return (
    <>
      {w && <button className="btn" onClick={() => { setErr(''); setF({}); }}>+ {addLabel}</button>}
      {!items.length && me && <p className="note">Belum ada data.</p>}
      {Object.entries(groups).map(([g, list]) => (
        <section key={g}>
          {groupBy && <h2>{g}</h2>}
          <div className="grid">
            {list.map(it => (
              <div className="card" key={it.id}>
                {img && it[img.k] && <img src={it[img.k]} alt="" />}
                <h3>{it[titleKey]}</h3>
                {fields.filter(x => x.k !== titleKey && x.type !== 'image' && x.k !== groupBy && it[x.k]).map(x =>
                  <p key={x.k}><b>{x.label}:</b> {String(it[x.k]).slice(0, x.type === 'textarea' ? 140 : 99)}</p>)}
                {meta.map(([l, k]) => it[k] && <p key={k}><b>{l}:</b> {it[k]}</p>)}
                {extra?.(it)}
                {w && <div className="row">
                  <button className="btn alt" onClick={() => { setErr(''); setF({ ...it, tanggal: it.tanggal?.slice(0, 10) }); }}>Edit</button>
                  <button className="btn alt danger" onClick={() => del(it.id)}>Hapus</button></div>}
              </div>))}
          </div>
        </section>))}
      {f && (
        <div className="overlay"><form className="modal" onSubmit={save}>
          <h2>{f.id ? 'Edit data' : addLabel}</h2>
          {fields.map(x => <label key={x.k} className="fld">{x.label}{input(x)}</label>)}
          {err && <p className="err">{err}</p>}
          <div className="row"><button className="btn" disabled={busy}>{busy ? 'Memproses…' : 'Simpan'}</button>
            <button type="button" className="btn alt" onClick={() => setF(null)}>Batal</button></div>
        </form></div>)}
    </>
  );
}
