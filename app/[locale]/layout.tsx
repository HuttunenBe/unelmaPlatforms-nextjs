import type {ReactNode} from 'react';
import {notFound} from 'next/navigation';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';

import type {NavLink} from '@/types/navigation.types';

import Header from '@/components/Layout/Header/Header';
import Footer from '@/components/Layout/Footer/Footer';
import StoreProvider from '@/components/StoreProvider/StoreProvider';
import BackToTopButton from '@/components/Common/BackToTopButton/BackToTopButton';
import {NextAuthProvider} from '@/components/NextAuthProvider/NextAuthProvider';

const SUPPORTED_LOCALES = ['en', 'fi'] as const;
type Locale = (typeof SUPPORTED_LOCALES)[number];

type LocaleLayoutProps = {
  children: ReactNode;
  // In Next 15, params is a Promise
  params: Promise<{locale: string}>;
};

const COPYRIGHT_HOLDER = 'Unelma';
const IS_USER_LOGGED_IN = false; // still placeholder

// NOTE: paths here are *without* locale prefix.
// Navigation.tsx will prepend /en or /fi via buildLocaleHref().
const NAV_LINKS: NavLink[] = [
  {id: 'home', name: 'Home', path: '/'},
  {id: 'products', name: 'Products', path: '/products'},
  {id: 'blog', name: 'Blog', path: '/blog'},
  {id: 'about', name: 'About Us', path: '/about'},
  {id: 'contact', name: 'Contact', path: '/contact'}
];

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map(locale => ({locale}));
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
  const {locale: rawLocale} = await params;
  const locale = rawLocale as Locale;

  if (!SUPPORTED_LOCALES.includes(locale)) {
    notFound();
  }

  // Pull messages for this locale (from i18n/request.ts + messages/*.json)
  const messages = await getMessages({locale});

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <NextAuthProvider>
        <StoreProvider>
          <Header navLinks={NAV_LINKS} isUserLoggedIn={IS_USER_LOGGED_IN} />
          <main className="w-full">{children}</main>
          <Footer copyrightHolder={COPYRIGHT_HOLDER} />
          <BackToTopButton />
        </StoreProvider>
      </NextAuthProvider>
    </NextIntlClientProvider>
  );
}
