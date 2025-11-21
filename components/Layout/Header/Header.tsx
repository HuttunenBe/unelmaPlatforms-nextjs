'use client';

import Link from 'next/link';
import { FC, useState } from 'react';
import Navigation from './Navigation';
import { HeaderProps } from '@/types/navigation.types';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import ShoppingCartIcon from '@heroicons/react/24/solid/ShoppingCartIcon';
import { useSelector } from 'react-redux';
import { RootState } from '@/lib/store';

const Header: FC<HeaderProps> = ({ navLinks }) => {
  const { data: session } = useSession();
  const isUserLoggedIn = !!session;
  const pathname = usePathname();
  const totalItems = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const isHome = pathname === '/';

  return (
    <header
      className={
        isHome
          ? 'absolute inset-x-0 top-0 z-20'
          : 'sticky top-0 inset-x-0 z-20 bg-black text-white shadow-md'
      } // temporary solution for header
    >
      {/* Top bar, desktop only */}
      <div className="p-2 hidden md:block bg-black text-white text-xs md:border-b md:border-white">
        <div className="mx-auto max-w-4xl px-4 py-2 flex items-center justify-center gap-3">
          <p className="tracking-widest text-center text-white">
            BE THE FIRST TO KNOW! SIGN UP FOR OUR NEWSLETTER TODAY!
          </p>
          <Link
            href="/newsletter"
            className="relative inline-flex items-center justify-start overflow-hidden
             px-4 py-1.5 rounded-xl border-2 border-transparent
             bg-white text-black
             transition-colors duration-500 ease-in-out
             group hover:bg-transparent hover:border-white hover:text-white"
          >
            {/* Subtle highlight, doesn't affect shape */}
            <span
              className="pointer-events-none w-32 h-32 rotate-45 translate-x-12 -translate-y-2
               absolute left-0 top-0 bg-white opacity-[3%]"
            />

            {/* Main animated square – reverse: slides OUT on hover */}
            <span
              className="pointer-events-none absolute top-0 left-0 w-48 h-48 -mt-1
               rotate-45 -translate-x-8 -translate-y-24 bg-white opacity-100
               transition-transform duration-500 ease-in-out
               group-hover:-translate-x-56"
            />

            {/* Text (inherits color from parent) */}
            <span className="relative w-full text-left font-bold tracking-wider">
              Subscribe
            </span>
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

          {/* Navigation*/}
          <nav className="hidden md:block md:justify-self-center">
            <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
          </nav>

          {/* Authentication links */}
          <ul className="hidden md:flex md:justify-self-end items-center gap-4">
            {isUserLoggedIn ? (
              <>
                <li>
                  <Link href="/profile" className="text-white hover:opacity-80">
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="inline-flex rounded-lg bg-primary px-3 text-white py-0.5 border-2 border-transparent transition ease-in-out hover:border-white hover:bg-transparent hover:text-white duration-300"
                    onClick={() => signOut({ callbackUrl: '/' })}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/register"
                    className="text-white-shade-30 font-semibold hover:text-white hover:[text-shadow:0_0_1px_white] transition ease-in-out duration-250"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="relative inline-flex items-center justify-center overflow-hidden
             rounded-lg bg-primary px-4 py-1 text-white
             border-2 border-transparent
             transition-colors duration-300 ease-out
             hover:border-transparent group"
                  >
                    {/* Sliding SVG layer */}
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

                    {/* Base text sliding out */}
                    <span
                      className="absolute flex items-center justify-center w-full h-full
               text-white
               transition-transform duration-300 ease-out
               transform group-hover:translate-x-full"
                    >
                      Log In
                    </span>

                    {/* Spacer to maintain size */}
                    <span className="relative invisible">Log In</span>
                  </Link>
                </li>
              </>
            )}
            {/* Cart Icon */}
            <li>
              <Link
                href="/cart"
                className="relative flex items-center hover:opacity-80"
              >
                <ShoppingCartIcon className="h-6 w-6 text-white" />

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
            </li>
          </ul>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
