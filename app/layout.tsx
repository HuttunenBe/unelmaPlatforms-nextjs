import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Rubik } from 'next/font/google';
import Header from '@/components/Layout/Header/Header';
import Footer from '@/components/Layout/Footer/Footer';
import StoreProvider from '@/components/StoreProvider/StoreProvider';
import BackToTopButton from '@/components/Common/BackToTopButton/BackToTopButton';
import { NextAuthProvider } from '@/components/NextAuthProvider/NextAuthProvider';
import Chatbot from '@/components/Chatbot/Chatbot';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Blog', path: '/blog' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const IS_USER_LOGGED_IN = false; // Placeholder: This will be managed by AuthContext later

const COPYRIGHT_HOLDER = 'Unelma';

// --- Root Layout Component ---

export const metadata: Metadata = {
  title: {
    default: 'Unelma Platforms',
    template: '%s | Unelma Platforms',
  },
  description: 'We are Software Platform Development Company',
  metadataBase: new URL('http://localhost:3000'), // has to be replaced with live url and comment deleted
  openGraph: {
    title: 'Unelma Platforms',
    description: 'We are Software Platform Development Company',
    url: 'http://localhost:3000', // has to be replaced with live url and comment deleted
    siteName: 'Unelma Platforms',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unelma Platforms',
    description: 'We are Software Platform Development Company',
    images: ['/og-image.png'], // img is dis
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
      <body className={rubik.className}>
        <NextAuthProvider>
          <StoreProvider>
            {/* Pass the static data into the Header */}
            <Header navLinks={NAV_LINKS} isUserLoggedIn={IS_USER_LOGGED_IN} />

            {/* Main content area */}
            {/* <main style={{ minHeight: '100vh', padding: '20px' }}>{children}</main> */}
            <main className="w-full">{children}</main>
            <Chatbot />
            {/* Pass the static data into the Footer */}
            <Footer copyrightHolder={COPYRIGHT_HOLDER} />
            <BackToTopButton />
          </StoreProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}
