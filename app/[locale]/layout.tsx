import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import type { NavLink } from '@/types/navigation.types';

import Header from '@/components/Layout/Header/Header';
import Footer from '@/components/Layout/Footer/Footer';
import StoreProvider from '@/components/StoreProvider/StoreProvider';
import { NextAuthProvider } from '@/components/NextAuthProvider/NextAuthProvider';
import { LOCALES, Locale } from '@/i18n/locales';
import FloatingActions from '@/components/Common/FloatingActions/FloatingActions';
import FloatingHelp from '@/components/Common/FloatingActions/FloatingHelp';
import ChristmasModal from '@/components/ChristmasModal';

type LocaleLayoutProps = {
  children: ReactNode;
  // In Next 15, params is a Promise
  params: Promise<{ locale: string }>;
};

const COPYRIGHT_HOLDER = 'Unelma';
const IS_USER_LOGGED_IN = false;

const NAV_LINKS: NavLink[] = [
  { id: 'home', name: 'Home', path: '/' },
  { id: 'products', name: 'Products', path: '/products' },
  { id: 'blog', name: 'Blog', path: '/blog' },
  { id: 'about', name: 'About Us', path: '/about' },
  { id: 'contact', name: 'Contact', path: '/contact' },
];

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  // ✅ validate using shared LOCALES
  if (!LOCALES.includes(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <NextAuthProvider>
        <StoreProvider>
          <ChristmasModal />
          <Header navLinks={NAV_LINKS} isUserLoggedIn={IS_USER_LOGGED_IN} />
          <main className="w-full">{children}</main>
          <Footer copyrightHolder={COPYRIGHT_HOLDER} />
          <FloatingHelp />
          <FloatingActions />
        </StoreProvider>
      </NextAuthProvider>
    </NextIntlClientProvider>
  );
}
