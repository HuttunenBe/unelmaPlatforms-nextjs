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
                    className="bg-[#2e6f92] px-4 py-1 text-white hover:bg-[#265f7c] transition rounded-lg"
                  >
                    Sign Up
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
    </header>
  );
};

export default Header;
