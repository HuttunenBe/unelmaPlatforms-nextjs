// app/layout.tsx
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Rubik } from 'next/font/google';

export const metadata: Metadata = {
  title: {
    default: 'Unelma Platforms',
    template: '%s | Unelma Platforms',
  },
  description: 'We are Software Platform Development Company',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'Unelma Platforms',
    description: 'We are Software Platform Development Company',
    url: 'http://localhost:3000',
    siteName: 'Unelma Platforms',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unelma Platforms',
    description: 'We are Software Platform Development Company',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

const rubik = Rubik({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-rubik',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${rubik.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
