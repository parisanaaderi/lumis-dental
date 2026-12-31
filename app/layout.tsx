import type { Metadata } from 'next';
import { Cormorant_Garamond, Vazirmatn } from 'next/font/google';
import './globals.css';

const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'], weight: ['400', '500', '600'], variable: '--font-vazirmatn', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-cormorant', display: 'swap' });

export const metadata: Metadata = {
  title: 'Lumis Dental Laboratory — Price List',
  description: 'Lumis Dental Laboratory Price List',
  metadataBase: new URL('https://lumisdental.ir'),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${cormorant.variable}`}><body>{children}</body></html>;
}