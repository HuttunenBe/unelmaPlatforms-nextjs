import './globals.css';
import type {Metadata, Viewport} from 'next';
import {Rubik} from 'next/font/google';
import {getLocale} from 'next-intl/server';

const rubik = Rubik({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-rubik'
});

export const metadata: Metadata = {
  title: {
    default: 'Unelma Platforms',
    template: '%s | Unelma Platforms'
  },
  description: 'We are Software Platform Development Company',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'Unelma Platforms',
    description: 'We are Software Platform Development Company',
    url: 'http://localhost:3000',
    siteName: 'Unelma Platforms',
    images: [{url: '/og-image.png', width: 1200, height: 630}],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unelma Platforms',
    description: 'We are Software Platform Development Company',
    images: ['/og-image.png']
  },
  robots: {index: true, follow: true},
  alternates: {canonical: '/'}
};

export const viewport: Viewport = {
  themeColor: '#ffffff'
};



export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale(); // for correct <html lang> on initial SSR

  return (
    <html lang={locale} dir="ltr" className={rubik.variable}>
      <body className={rubik.className}>{children}</body>
    </html>
  );
}
