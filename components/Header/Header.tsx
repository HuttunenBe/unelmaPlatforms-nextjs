'use client';

import Link from 'next/link';
import { FC } from 'react';
import Navigation from './Navigation';
import { HeaderProps } from '@/types/navigation.types';
import Image from 'next/image';

const Header: FC<HeaderProps> = ({ navLinks, isUserLoggedIn }) => {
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
      {/* <li>
        <button className="auth-button">
          {isUserLoggedIn ? 'Profile / Logout' : 'Login'}
        </button>
      </li>*/}
      <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
    </header>
  );
};
export default Header;
