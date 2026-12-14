import { put } from '@vercel/blob';
import { getUser } from '@/lib/auth';
import { NextResponse as N } from 'next/server';
export async function POST(req) {
  if (!(await getUser())) return N.json({ error: 'Login dulu' }, { status: 401 });
  const f = (await req.formData()).get('file');
  if (!f) return N.json({ error: 'File kosong' }, { status: 400 });
  const b = await put(`palasena/${Date.now()}.jpg`, f, { access: 'public', contentType: 'image/jpeg' });
  return N.json({ url: b.url });
}
