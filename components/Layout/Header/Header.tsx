'use client';

import Link from 'next/link';
import { FC, useState } from 'react';
import Navigation from './Navigation';
import { HeaderProps } from '@/types/navigation.types';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import ShoppingCartIcon from '@heroicons/react/24/solid/ShoppingCartIcon';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { useTranslations, useLocale } from 'next-intl';
import { LOCALES } from '@/i18n/locales'; // 👈 centralized locales
import { clearCart } from '@/lib/features/cart/cartSlice';

const Header: FC<HeaderProps> = ({ navLinks }) => {
  const { data: session } = useSession();
  const isUserLoggedIn = !!session;
  const pathname = usePathname();
  const totalItems = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  const locale = useLocale();
  const tHeader = useTranslations('Header');
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);

  const dispatch = useDispatch();

  // --- HOME DETECTION (centralized, locale-aware) ---

  const segments = pathname.split('/').filter(Boolean);
  // Home if:
  // - `/`
  // - or exactly `/{locale}` for any supported locale
  const isHome =
    segments.length === 0 ||
    (segments.length === 1 &&
      LOCALES.includes(segments[0] as (typeof LOCALES)[number]));

  // Determine current locale from URL or fallback to hook locale
  type LocaleType = (typeof LOCALES)[number];

  const currentLocale: LocaleType =
    segments.length > 0 && LOCALES.includes(segments[0] as LocaleType)
      ? (segments[0] as LocaleType)
      : (locale as LocaleType);

  // Preserve current path when switching locale
  const restSegments =
    segments.length > 0 && LOCALES.includes(segments[0] as LocaleType)
      ? segments.slice(1)
      : segments;

  const buildLocaleHref = (targetLocale: LocaleType) => {
    const newSegments = [targetLocale, ...restSegments];
    return '/' + newSegments.join('/');
  };

  const handleLogout = () => {
    dispatch(clearCart());
    signOut({ callbackUrl: `/${locale}` });
  };

  return (
    <header
      className={
        isHome
          ? 'absolute inset-x-0 top-0 z-20'
          : 'inset-x-0 z-20 bg-white text-black shadow-md'
      }
    >
      {/* TOP BAR, DESKTOP*/}
      <div className="p-2 hidden md:block bg-black text-white text-xs md:border-b md:border-white">
        <div className="mx-auto max-w-4xl px-4 py-2 flex items-center justify-center gap-3">
          <p className="tracking-widest text-center text-white">
            {tHeader('newsletterBarLine1')} {tHeader('newsletterBarLine2')}
          </p>
          <Link
            href={`/${locale}/newsletter`}
            className="relative inline-flex items-center justify-start overflow-hidden
         px-4 py-1.5 rounded-xl border-2 border-transparent
         bg-white text-black
         transition-colors duration-500 ease-in-out
         group hover:bg-transparent hover:border-white hover:text-white"
          >
            <span
              className="pointer-events-none w-32 h-32 rotate-45 translate-x-12 -translate-y-2
           absolute left-0 top-0 bg-white opacity-3"
            />
            <span
              className="pointer-events-none absolute top-0 left-0 w-48 h-48 -mt-1
           rotate-45 -translate-x-8 -translate-y-24 bg-white opacity-100
           transition-transform duration-500 ease-in-out
           group-hover:-translate-x-56"
            />
            <span className="relative w-full text-left font-bold tracking-wider">
              {tHeader('newsletterCta')}
            </span>
          </Link>
        </div>
      </div>

      {/* MAIN ROW */}
      <div className="w-full">
        <div
          className="
        mx-auto max-w-10xl px-6 md:px-10 lg:px-16 py-4
        flex items-center
      "
        >
          {/* LOGO */}
          <div className="flex-1 flex items-center">
            <Link
              href={`/${locale}`}
              aria-label="Unelma Platforms home"
              className="shrink-0"
            >
              <Image
                src={
                  isHome
                    ? '/home-page/unelma-logo-white.png'
                    : '/home-page/unelma-logo-black.png'
                }
                alt="Unelma logotype"
                width={120}
                height={40}
                priority
                className="h-auto w-auto"
              />
            </Link>
          </div>

          {/* NAVIGATION, DESKTOP*/}
          <nav className="hidden md:flex flex-1 justify-center">
            <Navigation
              navLinks={navLinks}
              isUserLoggedIn={isUserLoggedIn}
              isHome={isHome}
            />
          </nav>

          {/* LANGUAGE PLUS AUTHENTICATION BLOCK*/}
          <div className="flex-1 flex justify-end">
            <ul className="hidden md:flex items-center">
              <li>
                <div className="flex items-center gap-4">
                  {/* SHOPPING CART */}
                  <Link
                    href={`/${locale}/cart`}
                    className="relative flex items-center hover:opacity-80"
                  >
                    <ShoppingCartIcon
                      className={`[@media(max-width:1199px)]:h-4 [@media(max-width:1199px)]:w-4  md:h-6 md:w-6 ${
                        isHome ? 'text-white' : 'text-black'
                      }`}
                    />
                    {totalItems > 0 && (
                      <span
                        className="
                      absolute -top-2 -right-2 
                      bg-pink-500 text-white 
                      text-xs font-semibold 
                      px-1.5 py-0.5 rounded-full
                    "
                      >
                        {totalItems}
                      </span>
                    )}
                  </Link>

                  {/* LANGUAGE SWITCHER */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setLocaleMenuOpen(open => !open)}
                      className={`
                    flex items-center gap-1 text-sm [@media(max-width:1199px)]:text-xs font-semibold tracking-widest
                    transition
                    ${
                      isHome
                        ? 'text-white hover:text-white/70'
                        : 'text-black hover:text-black/70'
                    }
                  `}
                      aria-haspopup="listbox"
                      aria-expanded={localeMenuOpen}
                    >
                      <span>{currentLocale.toUpperCase()}</span>
                    </button>

                    {localeMenuOpen && (
                      <div className="absolute left-0 mt-1 flex flex-col z-40">
                        {LOCALES.filter(loc => loc !== currentLocale).map(
                          loc => (
                            <Link
                              key={loc}
                              href={buildLocaleHref(loc)}
                              onClick={() => setLocaleMenuOpen(false)}
                              className={`
                          text-xs font-semibold tracking-widest py-1.5
                          transition
                          ${
                            isHome
                              ? 'text-white/70 hover:text-white'
                              : 'text-black/70 hover:text-black'
                          }
                        `}
                            >
                              {loc.toUpperCase()}
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </li>

              {/* AUTHENTICATION */}
              <li className="ml-10">
                <div className="flex items-center gap-4">
                  {isUserLoggedIn ? (
                    <>
                      <Link
                        href={`/${locale}/profile`}
                        className={`hover:opacity-80 ${
                          isHome ? 'text-white' : 'text-black'
                        }`}
                      >
                        {tHeader('profile')}
                      </Link>
                      <button
                        className={`inline-flex rounded-lg px-3 py-0.5 border-2 transition ease-in-out duration-300 text-base [@media(max-width:1199px)]:text-sm ${
                          isHome
                            ? 'bg-primary text-white hover:border-white hover:bg-transparent hover:text-white'
                            : 'bg-primary text-white hover:border-black hover:bg-transparent hover:text-black'
                        }`}
                        onClick={handleLogout}
                      >
                        {tHeader('logout')}
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href={`/${locale}/register`}
                        className={`font-normal transition ease-in-out text-base [@media(max-width:1199px)]:text-sm duration-250 hover:[text-shadow:0_0_1px_currentColor] ${
                          isHome
                            ? 'text-white hover:text-white-shade-30'
                            : 'text-black/70 hover:text-black'
                        }`}
                      >
                        {tHeader('signUp')}
                      </Link>
                      <Link
                        href={`/${locale}/login`}
                        className="relative inline-flex items-center justify-center overflow-hidden
                      rounded-lg bg-primary px-4 py-1 text-white
                      border-2 border-transparent
                      transition-colors duration-300 ease-out
                      hover:border-transparent group text-base [@media(max-width:1199px)]:text-sm"
                      >
                        <span
                          className="absolute inset-0 flex items-center justify-center w-full h-full
                        text-white bg-primary
                        transform -translate-x-full
                        transition-transform duration-300 ease-out
                        group-hover:translate-x-0"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </span>
                        <span
                          className="absolute flex items-center justify-center w-full h-full
                        text-white
                        transition-transform duration-300 ease-out
                        transform group-hover:translate-x-full"
                        >
                          {tHeader('logIn')}
                        </span>
                        <span className="relative invisible">
                          {tHeader('logIn')}
                        </span>
                      </Link>
                    </>
                  )}
                </div>
              </li>
            </ul>

            {/* MOBILE HAM, MOBILE */}
            <div className="md:hidden">
              <Navigation
                navLinks={navLinks}
                isUserLoggedIn={isUserLoggedIn}
                isHome={isHome}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
