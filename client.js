const up = async blob => {
  const fd = new FormData(); fd.append('file', blob, 'foto.jpg');
  const r = await fetch('/api/upload', { method: 'POST', body: fd });
  if (!r.ok) throw new Error('upload');
  return (await r.json()).url;
};
// Perkecil gambar (maks 1600px) dan, bila lines diberikan, tempelkan teks stempel di bagian bawah.
async function draw(file, lines) {
  const bm = await createImageBitmap(file);
  const s = Math.min(1, 1600 / bm.width), c = document.createElement('canvas');
  c.width = bm.width * s; c.height = bm.height * s;
  const x = c.getContext('2d'); x.drawImage(bm, 0, 0, c.width, c.height);
  if (lines) {
    const fs = Math.round(c.width / 38), h = fs * 1.4 * lines.length + fs * 0.6;
    x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, c.height - h, c.width, h);
    x.fillStyle = '#fff'; x.font = `${fs}px sans-serif`;
    lines.forEach((t, i) => x.fillText(t, fs / 2, c.height - h + fs * 1.4 * (i + 1) - fs * 0.2));
  }
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
}
const geo = () => new Promise(r => navigator.geolocation
  ? navigator.geolocation.getCurrentPosition(p => r(p.coords), () => r(null), { timeout: 8000, enableHighAccuracy: true })
  : r(null));

export const plainUpload = async file => up(await draw(file));

export async function stampUpload(file) {
  const now = new Date(), g = await geo();
  let addr = '';
  if (g) try {
    const j = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${g.latitude}&lon=${g.longitude}`)).json();
    addr = j.display_name || '';
  } catch {}
  const lines = [
    now.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' }),
    g ? `${g.latitude.toFixed(6)}, ${g.longitude.toFixed(6)}` : 'Lokasi tidak tersedia',
    addr.slice(0, 90),
  ].filter(Boolean);
  return { url: await up(await draw(file, lines)), taken_at: now.toISOString(), lat: g?.latitude ?? null, lng: g?.longitude ?? null };
}

export function printNotulen(n) {
  const e = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const tgl = new Date(n.tanggal).toLocaleDateString('id-ID', { dateStyle: 'long' });
  const row = (a, b) => `<tr><td>${a}</td><td>: ${e(b)}</td></tr>`;
  const w = window.open('', '_blank');
  w.document.write(`<html><head><title>${e(n.judul)}</title><style>
    body{font:14px/1.6 Georgia,serif;margin:40px;color:#000}h1,h2{text-align:center;margin:0}h2{font-weight:normal;margin-bottom:16px}
    pre{white-space:pre-wrap;font:inherit}td{padding:1px 14px 1px 0;vertical-align:top}.t{margin-top:70px;display:flex;justify-content:space-between}
    </style></head><body><h1>NOTULENSI RAPAT</h1><h2>PALASENA</h2><hr>
    <table>${row('Judul', n.judul)}${row('Hari/Tanggal', tgl)}${row('Tempat', n.tempat)}${row('Peserta', n.peserta)}</table><hr>
    <pre>${e(n.isi)}</pre>
    <div class="t"><div>Mengetahui,<br>Ketua<br><br><br><br>( ................ )</div>
    <div>Notulis<br><br><br><br><br>( ${e(n.penulis || '................')} )</div></div></body></html>`);
  w.document.close(); w.focus(); setTimeout(() => w.print(), 400);
}
