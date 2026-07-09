import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SAILLIO Admin Web',
  description: 'Standalone Admin Panel for SAILLIO',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
