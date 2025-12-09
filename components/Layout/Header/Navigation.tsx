'use client';

import Link from 'next/link';
import {FC, useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {signOut} from 'next-auth/react';
import {NavProps} from '@/types/navigation.types';
import {XMarkIcon, Bars3Icon} from '@heroicons/react/24/solid';
import {useTranslations} from 'next-intl';

const LOCALES = ['en', 'fi', 'ru'] as const;
type Locale = (typeof LOCALES)[number];

const getFlag = (locale: Locale) =>
  locale === 'en' ? '🇬🇧' : locale === 'fi' ? '🇫🇮' : '🇷🇺';

const Navigation: FC<NavProps> = ({navLinks, isUserLoggedIn, isHome}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const localeMenuRef = useRef<HTMLDivElement | null>(null);

  const pathname = usePathname() || '/';
  const tNav = useTranslations('Nav');
  const tHeader = useTranslations('Header');

  // Detect current locale from URL
  const segments = pathname.split('/').filter(Boolean); // e.g. ['en', 'products', 'foo']
  let currentLocale: Locale = 'en';

  if (segments.length > 0 && LOCALES.includes(segments[0] as Locale)) {
    currentLocale = segments[0] as Locale;
  }

  // Build href for a given locale, optionally targeting a specific path
  const buildLocaleHref = (locale: Locale, targetPath?: string) => {
    // If explicit path is given, build /locale/targetPath
    if (targetPath) {
      const cleaned = targetPath.startsWith('/')
        ? targetPath.slice(1)
        : targetPath;
      return cleaned ? `/${locale}/${cleaned}` : `/${locale}`;
    }

    // Otherwise, preserve the current path, just swap locale
    const rest =
      segments.length > 0 && LOCALES.includes(segments[0] as Locale)
        ? segments.slice(1)
        : segments;

    const newSegments = [locale, ...rest];
    return '/' + newSegments.join('/');
  };

  // Close mobile menu when route changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileMenuOpen(false);
    setLocaleMenuOpen(false);
  }, [pathname]);

  // Close menus on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (
        mobileMenuOpen &&
        !target.closest('.mobileMenu') &&
        !target.closest('.mobileMenuButton')
      ) {
        setMobileMenuOpen(false);
      }

      if (
        localeMenuOpen &&
        !target.closest('.localeMenu') &&
        !target.closest('.localeMenuButton')
      ) {
        setLocaleMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileMenuOpen, localeMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
  }, [mobileMenuOpen]);

  return (
    <>
      {/* LINKS + LANGUAGE SWITCHER, DESKTOP */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map(link => (
          <Link
            key={link.path}
            href={buildLocaleHref(currentLocale, link.path)}
            className={`
              whitespace-nowrap font-normal transition ease-in-out duration-250
              ${
                isHome
                  ? 'text-white hover:text-white/70'
                  : 'text-black hover:text-black/70'
              }
            `}
          >
            {tNav(link.id)}
          </Link>
        ))}

        {/* Language switcher dropdown (desktop) */}
        <div className="relative ml-4">
          <button
            type="button"
            onClick={() => setLocaleMenuOpen(open => !open)}
            className={`
              localeMenuButton flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold tracking-widest
              transition
              ${
                isHome
                  ? 'border-white/40 text-white hover:border-white hover:bg-white/10'
                  : 'border-black/20 text-black hover:border-black hover:bg-black/5'
              }
            `}
            aria-haspopup="listbox"
            aria-expanded={localeMenuOpen}
          >
            <span className="text-base">{getFlag(currentLocale)}</span>
            <span>{currentLocale.toUpperCase()}</span>
            <span className="text-[10px] opacity-70">
              ▾
            </span>
          </button>

          {localeMenuOpen && (
            <div
              ref={localeMenuRef}
              className={`
                localeMenu absolute right-0 mt-2 w-32 rounded-lg bg-white shadow-lg ring-1 ring-black/5 z-40
              `}
            >
              {LOCALES.map(locale => {
                const isActive = locale === currentLocale;

                return (
                  <Link
                    key={locale}
                    href={buildLocaleHref(locale)}
                    onClick={() => setLocaleMenuOpen(false)}
                    className={`
                      flex items-center gap-2 px-3 py-2 text-xs font-semibold tracking-widest
                      transition
                      ${
                        isActive
                          ? 'bg-gray-100 text-black'
                          : 'text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    <span className="text-base">{getFlag(locale)}</span>
                    <span>{locale.toUpperCase()}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE HAMBURGER */}
      <button
        type="button"
        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobileMenuPanel"
        onClick={() => setMobileMenuOpen(s => !s)}
        className={`
          mobileMenuButton inline-flex md:hidden items-center justify-center h-10 w-10 rounded-md
          transition
          ${isHome ? 'text-white hover:bg-white' : 'text-black hover:bg-black'}
        `}
      >
        {mobileMenuOpen ? (
          <XMarkIcon className="h-7 w-7" />
        ) : (
          <Bars3Icon className="h-9 w-9" />
        )}
      </button>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          id="mobileMenuPanel"
          className="fixed inset-0 z-30 bg-white"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute right-4 top-6 text-3xl"
          >
            <XMarkIcon className="h-8 w-8 text-black" />
          </button>

          <div
            ref={mobileMenuRef}
            className="mobileMenu flex h-full w-full items-center justify-center"
          >
            <div className="flex flex-col items-center w-full">
              {/* LINKS */}
              <ul className="flex flex-col items-center gap-8 text-2xl mt-8">
                {navLinks.map(link => (
                  <li key={link.path}>
                    <Link
                      href={buildLocaleHref(currentLocale, link.path)}
                      className="whitespace-nowrap text-black hover:opacity-70 transition"
                    >
                      {tNav(link.id)}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Language switcher (mobile, simple flags) */}
              <div className="mt-10 flex gap-6">
                {LOCALES.map(locale => {
                  const isActive = locale === currentLocale;

                  return (
                    <Link
                      key={locale}
                      href={buildLocaleHref(locale)}
                      className={`
                        flex items-center gap-2 text-sm font-semibold tracking-widest
                        transition
                        ${
                          isActive
                            ? 'text-black'
                            : 'text-black/60 hover:text-black'
                        }
                      `}
                    >
                      <span className="text-2xl">{getFlag(locale)}</span>
                      <span>{locale.toUpperCase()}</span>
                    </Link>
                  );
                })}
              </div>

              {/* NEWSLETTER + AUTH */}
              <div className="mt-16 flex flex-col items-center gap-4">
                <div className="text-[11px] tracking-widest text-black/60 text-center leading-5">
                  <p>{tHeader('newsletterLine1')}</p>
                  <p>{tHeader('newsletterLine2')}</p>
                </div>
                <Link
                  href={buildLocaleHref(currentLocale, '/newsletter')}
                  className="rounded-md bg-black px-5 py-2 text-white text-sm"
                >
                  {tHeader('newsletterCta')}
                </Link>

                {!isUserLoggedIn ? (
                  <>
                    <Link
                      href={buildLocaleHref(currentLocale, '/register')}
                      className="mt-1 text-lg hover:opacity-70"
                    >
                      {tHeader('signUp')}
                    </Link>
                    <Link
                      href={buildLocaleHref(currentLocale, '/login')}
                      className="text-lg hover:opacity-70"
                    >
                      {tHeader('logIn')}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href={buildLocaleHref(currentLocale, '/profile')}
                      className="mt-3 text-lg hover:opacity-70"
                    >
                      {tHeader('profile')}
                    </Link>
                    <button
                      onClick={() =>
                        signOut({
                          callbackUrl: buildLocaleHref(currentLocale, '/')
                        })
                      }
                      className="text-lg hover:opacity-70"
                    >
                      {tHeader('logout')}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
