'use client';

import Link from 'next/link';
import { FC, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { NavProps } from '@/types/navigation.types';
import { XMarkIcon, Bars3Icon } from '@heroicons/react/24/solid';

const Navigation: FC<NavProps> = ({ navLinks, isUserLoggedIn }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close on outside click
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
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileMenuOpen]);

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(link => (
          <Link
            key={link.path}
            href={link.path}
            className="text-white-shade-30 font-semibold hover:text-white hover:[text-shadow:0_0_1px_white] transition ease-in-out duration-250"
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        type="button"
        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobileMenuPanel"
        onClick={() => setMobileMenuOpen(s => !s)}
        className="inline-flex md:hidden items-center justify-center h-10 w-10 rounded-md text-white hover:bg-white transition"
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
          className="fixed inset-0 z-2 bg-white"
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
              {/* Main links */}
              <ul className="flex flex-col items-center gap-8 text-2xl mt-8">
                {navLinks.map(link => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="text-black hover:opacity-70 transition"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Newsletter & auth block */}
              <div className="mt-16 flex flex-col items-center gap-4">
                <div className="text-[11px] tracking-widest text-black/60 text-center leading-5">
                  <p>BE THE FIRST TO KNOW</p>
                  <p>SIGN UP FOR OUR NEWSLETTER TODAY</p>
                </div>
                <Link
                  href="/newsletter"
                  className="rounded-md bg-black px-5 py-2 text-white text-sm"
                >
                  Subscribe
                </Link>

                {/* Authentification */}
                {!isUserLoggedIn ? (
                  <>
                    <Link
                      href="/register"
                      className="mt-1 text-lg hover:opacity-70"
                    >
                      Sign Up
                    </Link>
                    <Link href="/login" className="text-lg hover:opacity-70">
                      Log In
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/profile"
                      className="mt-3 text-lg hover:opacity-70"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => signOut({ callbackUrl: '/' })}
                      className="text-lg hover:opacity-70"
                    >
                      Logout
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
