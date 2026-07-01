import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: 'Ersurer Hub — Uygulama Merkezi',
  description:
    'Ersurer Yazılım ve Teknoloji — Tüm uygulamalarınıza ve platformlarınıza tek yerden hızlı erişim.',
  keywords: 'ersurer, ersurer.com, hub, uygulama merkezi, kuran, haber',
  openGraph: {
    title: 'Ersurer Hub',
    description: 'Tüm uygulamalarınıza tek yerden ulaşın.',
    siteName: 'Ersurer Hub',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
