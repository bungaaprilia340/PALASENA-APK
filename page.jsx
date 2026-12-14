'use client';
import Crud from '@/components/Crud';
export default function P() {
  return (<><h1>Anggota aktif per angkatan</h1>
    <p className="note">Admin dapat menambah anggota manual. Anggota yang mendaftar akun otomatis masuk ke daftar ini.</p>
    <Crud res="anggota" titleKey="nama" groupBy="angkatan" adminOnly addLabel="Tambah anggota"
      fields={[{ k: 'nama', label: 'Nama lengkap', req: 1 }, { k: 'angkatan', label: 'Angkatan', req: 1 }, { k: 'kelas', label: 'Kelas' },
        { k: 'jabatan', label: 'Jabatan' }, { k: 'status', label: 'Status', type: 'select', options: ['aktif', 'nonaktif'] }]} /></>);
}
