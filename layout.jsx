import './globals.css';
import Nav from '@/components/Nav';
export const metadata = { title: 'Palasena', description: 'Aplikasi monitoring kegiatan Palasena' };
export default function Root({ children }) {
  return <html lang="id"><body><Nav /><main>{children}</main></body></html>;
}
