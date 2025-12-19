'use client';

import Link from 'next/link';
import { FC, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { NavProps } from '@/types/navigation.types';
import { useTranslations } from 'next-intl';
import { LOCALES, Locale, DEFAULT_LOCALE } from '@/i18n/locales';
import ShoppingCartIcon from '@heroicons/react/24/solid/ShoppingCartIcon';

const HamburgerToggleIcon: FC<{ open: boolean }> = ({ open }) => {
  return (
    <span className="relative block h-6 w-6" aria-hidden="true">
      <span
        className={[
          'absolute left-0 top-1 block h-[2px] w-6 rounded-full bg-current transition-transform duration-200 ease-in-out',
          open ? 'translate-y-[8px] rotate-45' : '',
        ].join(' ')}
      />
      <span
        className={[
          'absolute left-0 top-1/2 block h-[2px] w-6 -translate-y-1/2 rounded-full bg-current transition-all duration-200 ease-in-out',
          open ? 'opacity-0 scale-x-75' : 'opacity-100',
        ].join(' ')}
      />
      <span
        className={[
          'absolute left-0 bottom-1 block h-[2px] w-6 rounded-full bg-current transition-transform duration-200 ease-in-out',
          open ? '-translate-y-[8px] -rotate-45' : '',
        ].join(' ')}
      />
    </span>
  );
};

type BtnRect = {
  top: number;
  left: number;
  width: number;
  height: number;
} | null;

const Navigation: FC<NavProps> = ({
  navLinks,
  isUserLoggedIn,
  isHome,
  mobileView,
  locale,
  totalItems,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mobilePanelRef = useRef<HTMLDivElement | null>(null);

  const hamburgerBtnRef = useRef<HTMLButtonElement | null>(null);
  const [hamburgerRect, setHamburgerRect] = useState<BtnRect>(null);

  const pathname = usePathname() || '/';
  const tNav = useTranslations('Nav');
  const tHeader = useTranslations('Header');

  const segments = pathname.split('/').filter(Boolean);
  let currentLocale: Locale = DEFAULT_LOCALE;

  if (segments.length > 0 && LOCALES.includes(segments[0] as Locale)) {
    currentLocale = segments[0] as Locale;
  }

  const buildLocaleHref = (locale: Locale, targetPath?: string) => {
    if (targetPath) {
      const cleaned = targetPath.startsWith('/')
        ? targetPath.slice(1)
        : targetPath;
      return cleaned ? `/${locale}/${cleaned}` : `/${locale}`;
    }

    const rest =
      segments.length > 0 && LOCALES.includes(segments[0] as Locale)
        ? segments.slice(1)
        : segments;

    const newSegments = [locale, ...rest];
    return '/' + newSegments.join('/');
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileMenuOpen(false);
  }, [pathname]);

  useLayoutEffect(() => {
    const measure = () => {
      const el = hamburgerBtnRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setHamburgerRect({
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      });
    };

    if (mobileMenuOpen) {
      measure();
      window.addEventListener('resize', measure);
      window.addEventListener('scroll', measure, { passive: true });
      return () => {
        window.removeEventListener('resize', measure);
        window.removeEventListener('scroll', measure);
      };
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    const KEEP_OPEN_SELECTOR = '[data-keep-mobile-menu-open]';

    const handlePointerDown = (e: PointerEvent) => {
      if (!mobileMenuOpen) return;

      const target = e.target as HTMLElement;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const path = (e as any).composedPath?.() as EventTarget[] | undefined;
      if (path?.length) {
        for (const node of path) {
          if (
            node instanceof HTMLElement &&
            (node.matches(KEEP_OPEN_SELECTOR) ||
              node.closest?.(KEEP_OPEN_SELECTOR))
          ) {
            return;
          }
        }
      } else if (target?.closest?.(KEEP_OPEN_SELECTOR)) {
        return;
      }

      if (mobilePanelRef.current?.contains(target)) return;

      e.preventDefault();
      e.stopPropagation();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (e as any).stopImmediatePropagation?.();

      setMobileMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown, {
      capture: true,
    });
    return () =>
      document.removeEventListener('pointerdown', handlePointerDown, {
        capture: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const body = document.body;

    if (!mobileMenuOpen) {
      const y = body.dataset.scrollY ? parseInt(body.dataset.scrollY, 10) : 0;

      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      body.style.overflow = '';
      body.dataset.scrollY = '';

      window.scrollTo(0, y);
      return;
    }

    const y = window.scrollY;
    body.dataset.scrollY = String(y);

    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';

    return () => {
      const yy = body.dataset.scrollY ? parseInt(body.dataset.scrollY, 10) : 0;

      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      body.style.overflow = '';
      body.dataset.scrollY = '';

      window.scrollTo(0, yy);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* LINKS, DESKTOP */}
      <div className="hidden md:flex items-center gap-10 [@media(max-width:1199px)]:gap-6">
        {navLinks.map(link => (
          <Link
            key={link.path}
            href={buildLocaleHref(currentLocale, link.path)}
            className={`
              whitespace-nowrap
              md:text-base
              [@media(max-width:1199px)]:text-sm transition ease-in-out duration-250
              ${isHome ? 'text-white hover:text-white/70' : 'text-black hover:text-black/70'}
            `}
          >
            {tNav(link.id)}
          </Link>
        ))}
      </div>

      {/* MOBILE HAMBURGER */}
      <button
        ref={hamburgerBtnRef}
        type="button"
        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobileMenuPanel"
        onClick={() => setMobileMenuOpen(s => !s)}
        className={`
          mobileMenuButton inline-flex md:hidden items-center justify-center h-10 w-10 rounded-md
          transition
          ${isHome ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/10'}
        `}
      >
        <HamburgerToggleIcon open={mobileMenuOpen} />
      </button>

      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && (
        <div
          ref={mobilePanelRef}
          id="mobileMenuPanel"
          className="fixed inset-0 z-[9999] bg-white"
          role="dialog"
          aria-modal="true"
        >
          {hamburgerRect && (
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className={`
                mobileMenuButton fixed z-[10000] inline-flex items-center justify-center rounded-md
                transition text-black hover:bg-black/10
              `}
              style={{
                top: hamburgerRect.top,
                left: hamburgerRect.left,
                width: hamburgerRect.width,
                height: hamburgerRect.height,
              }}
            >
              <HamburgerToggleIcon open />
            </button>
          )}

          <div className="mobileMenu flex h-full w-full items-center justify-center">
            <div className="flex flex-col items-center w-full">
              {/* LINKS */}
              <ul className="flex flex-col items-center gap-8 [@media(max-height:700px)]:gap-5 text-2xl mt-8 [@media(max-height:700px)]:text-lg">
                {navLinks.map(link => (
                  <li key={link.path}>
                    <Link
                      href={buildLocaleHref(currentLocale, link.path)}
                      className="whitespace-nowrap text-black hover:opacity-70 transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {tNav(link.id)}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* LANGUAGE SWITCHER, MOBILE */}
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
                        ${isActive ? 'text-black' : 'text-black/60 hover:text-black'}
                      `}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{locale.toUpperCase()}</span>
                    </Link>
                  );
                })}
              </div>
              {mobileView && locale && (
                <Link
                  href={`/${locale}/cart`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-6 relative inline-flex items-center justify-center"
                  aria-label="Open cart"
                >
                  <ShoppingCartIcon className="h-7 w-7 text-black" />

                  {(totalItems ?? 0) > 0 && (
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
              )}

              {/* NEWSLETTER + AUTH */}
              <div className="mt-16 flex flex-col items-center gap-4">
                <div className="text-xs tracking-widest text-black/60 text-center leading-5">
                  <p>{tHeader('newsletterLine1')}</p>
                  <p>{tHeader('newsletterLine2')}</p>
                </div>

                <Link
                  href={`${buildLocaleHref(currentLocale, '/')}#newsletter-signup`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-black px-5 py-2 text-white text-sm"
                >
                  {tHeader('newsletterCta')}
                </Link>

                {!isUserLoggedIn ? (
                  <>
                    <Link
                      href={buildLocaleHref(currentLocale, '/register')}
                      className="mt-1 text-lg [@media(max-height:700px)]:text-base hover:opacity-70"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {tHeader('signUp')}
                    </Link>
                    <Link
                      href={buildLocaleHref(currentLocale, '/login')}
                      className="text-lg [@media(max-height:700px)]:text-base hover:opacity-70"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {tHeader('logIn')}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href={buildLocaleHref(currentLocale, '/profile')}
                      className="mt-3 text-base hover:opacity-70"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {tHeader('profile')}
                    </Link>
                    <button
                      onClick={() =>
                        signOut({
                          callbackUrl: buildLocaleHref(currentLocale, '/'),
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
