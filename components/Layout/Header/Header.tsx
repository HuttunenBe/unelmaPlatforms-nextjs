'use client';

import Link from 'next/link';
import { FC, useState } from 'react';
import Navigation from './Navigation';
import { HeaderProps } from '@/types/navigation.types';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';

const Header: FC<HeaderProps> = ({ navLinks }) => {
  const { data: session } = useSession();
  const isUserLoggedIn = !!session;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header
      className={
        isHome
          ? 'absolute inset-x-0 top-0 z-20'
          : 'sticky top-0 inset-x-0 z-20 bg-black text-white shadow-md'
      } // temporary solution
    >
      {/* Top bar, desktop only */}
      <div className="p-2 hidden md:block bg-black text-white text-xs md:border-b md:border-white/90">
        <div className="mx-auto max-w-4xl px-4 py-2 flex items-center justify-center gap-3">
          <p className="tracking-widest text-center text-white">
            BE THE FIRST TO KNOW! SIGN UP FOR OUR NEWSLETTER TODAY!
          </p>
          <Link
            href="/newsletter"
            className="text-black px-6 py-2 bg-white rounded-xl transition easy-in-out hover:bg-gray-400 duration-300"
          >
            <strong className="tracking-wider font-bold">Subscribe</strong>
          </Link>
        </div>
      </div>

      {/* Main row */}
      <div className="w-full">
        <div
          className="
            mx-auto max-w-7xl px-4 py-4
            flex items-center justify-between       
            md:grid md:grid-cols-3 md:items-center
          "
        >
          {/* Logotype */}
          <Link href="/" className="" aria-label="Unelma Platforms home">
            <Image
              src="/home-page/unelma-logo-white.png"
              alt="Unelma logotype"
              width={120}
              height={41}
              className=""
              priority
            />
          </Link>

          {/* Navigation, works on desktop only*/}
          <nav className="hidden md:block md:justify-self-center">
            <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
          </nav>

          {/* Authentication links, works on desktop only */}
          <ul className="hidden md:flex md:justify-self-end items-center gap-4">
            {isUserLoggedIn ? (
              <>
                <li>
                  <Link href="/profile" className="">
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className=""
                    onClick={() => signOut({ callbackUrl: '/' })}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" className="text-white hover:opacity-80">
                    Log In
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="bg-sky-600 px-4 py-1 text-white hover:bg-sky-500 transition rounded-lg"
                  >
                    Sign In
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Mobile hamburger, works on mobile only */}
          <div className="md:hidden">
            <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
          </div>
        </div>
      </div>

      {/* MOBILE MENU PANEL */}

      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white shadow-lg pb-4">
          <nav className="flex flex-col items-start px-4 pt-4 space-y-3">
            {/* Re-use Navigation with mobileView prop for vertical links */}
            <Navigation
              navLinks={navLinks.map(link => ({ ...link, onClick: closeMenu }))}
              isUserLoggedIn={isUserLoggedIn}
              mobileView={true}
            />

            {/* Mobile Auth Buttons (styled for column layout) */}
            <div className="flex flex-col space-y-2 pt-4 w-full">
              {isUserLoggedIn ? (
                <>
                  <Link
                    href="/profile"
                    onClick={closeMenu}
                    className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 rounded border border-gray-300"
                  >
                    Profile
                  </Link>
                  <button
                    className="w-full text-left px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={() => {
                      signOut({ callbackUrl: '/' });
                      closeMenu();
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/register"
                    onClick={closeMenu}
                    className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 rounded border border-gray-300"
                  >
                    Register
                  </Link>
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="w-full text-left px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
