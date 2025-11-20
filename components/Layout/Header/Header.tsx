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
      <div className="p-2 hidden md:block bg-black text-white text-xs md:border-b md:border-white/90">
        <div className="mx-auto max-w-4xl px-4 py-2 flex items-center justify-center gap-3">
          <p className="tracking-widest text-center text-white">
            BE THE FIRST TO KNOW! SIGN UP FOR OUR NEWSLETTER TODAY!
          </p>
          <Link
            href="/newsletter"
            className="text-black px-4 py-1.5 bg-white rounded-xl border-2 border-transparent transition ease-in-out hover:border-white hover:bg-black hover:text-white duration-300"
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
                    className="text-white hover:opacity-80"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="inline-flex rounded-lg bg-primary px-3 text-white py-0.5 border-2 border-transparent transition ease-in-out hover:border-white hover:bg-transparent hover:text-white duration-300"
                  >
                    Log In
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
