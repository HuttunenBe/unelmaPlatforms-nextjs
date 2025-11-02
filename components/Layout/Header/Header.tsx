'use client';

import Link from 'next/link';
import { FC } from 'react';
import Navigation from './Navigation';
import { HeaderProps } from '@/types/navigation.types';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';

const Header: FC<HeaderProps> = ({ navLinks }) => {
   const { data: session } = useSession();
  const isUserLoggedIn = !!session;
  return (
    <header>
      <Link href="/">
        <Image
          src="/spacefrog.png"
          alt="Unelma Platforms Logo"
          width={50}
          height={50}
        />
        <h1>UNELMA Solutions</h1>
      </Link>
       <li style={{ listStyleType: 'none' }}>
        {isUserLoggedIn ? (
          <>
            <Link href="/profile" className="auth-button">
              Profile
            </Link>
            <button
              className="auth-button"
              onClick={() => signOut({ callbackUrl: '/' })}
              style={{ marginLeft: '0.5rem' }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link href="/login" className="auth-button">
            Login
          </Link>
        )}
      </li>
      <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
    </header>
  );
};
export default Header;
