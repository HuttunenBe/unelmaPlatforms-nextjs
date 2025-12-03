// app/[locale]/layout.tsx
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';

import Header from '@/components/Layout/Header/Header';
import Footer from '@/components/Layout/Footer/Footer';
import StoreProvider from '@/components/StoreProvider/StoreProvider';
import BackToTopButton from '@/components/Common/BackToTopButton/BackToTopButton';
import { NextAuthProvider } from '@/components/NextAuthProvider/NextAuthProvider';

const SUPPORTED_LOCALES = ['en', 'fi'] as const;
type Locale = (typeof SUPPORTED_LOCALES)[number];

type LocaleLayoutProps = {
  children: ReactNode;
  // ⬇️ NOTE: params is now a Promise in Next 15
  params: Promise<{ locale: string }>;
};

const COPYRIGHT_HOLDER = 'Unelma';

function createNavLinks(locale: Locale) {
  return [
    { name: 'Home', path: `/${locale}` },
    { name: 'Products', path: `/${locale}/products` },
    { name: 'Blog', path: `/${locale}/blog` },
    { name: 'About Us', path: `/${locale}/about` },
    { name: 'Contact', path: `/${locale}/contact` },
  ];
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  // ⬇️ This is the important fix for the "params is a Promise" error
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  if (!SUPPORTED_LOCALES.includes(locale)) {
    notFound();
  }

  // Minimal inline messages so NextIntlClientProvider works
  const messages = {
    Common: {
      hello: locale === 'en' ? 'Hello' : 'Hei',
      welcome:
        locale === 'en' ? 'Welcome to Unelma' : 'Tervetuloa Unelmaan',
    },
  };

  const navLinks = createNavLinks(locale);
  const IS_USER_LOGGED_IN = false; // still placeholder

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <NextAuthProvider>
        <StoreProvider>
          <Header navLinks={navLinks} isUserLoggedIn={IS_USER_LOGGED_IN} />
          <main className="w-full">{children}</main>
          <Footer copyrightHolder={COPYRIGHT_HOLDER} />
          <BackToTopButton />
        </StoreProvider>
      </NextAuthProvider>
    </NextIntlClientProvider>
  );
}
