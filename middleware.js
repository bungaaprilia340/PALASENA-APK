import { NextResponse } from 'next/server';
// Halaman data hanya bisa dibuka setelah login (API tetap memverifikasi token sendiri).
export function middleware(req) {
  if (!req.cookies.get('tok')) return NextResponse.redirect(new URL('/login', req.url));
}
export const config = { matcher: ['/notulensi/:path*', '/dokumentasi/:path*', '/anggota/:path*', '/pembina/:path*', '/inventaris/:path*', '/profil/:path*'] };
