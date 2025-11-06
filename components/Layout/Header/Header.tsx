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
    <header className="app-header"> {/* Use a simple class for the header base */}
      
      {/* 1. TOP ROW: Newsletter CTA */}
      <div className="app-top-bar">
        <div className="app-top-bar-content">
          <p className="app-top-bar-text">
         BE THE FIRST TO KNOW! SIGN UP FOR OUR NEWSLETTER TODAY!
          </p>
          <Link href="/#newsletter-signup" className="app-top-bar-link">
            Subscribe
          </Link>
        </div>
      </div>
      
      {/* 2. MAIN NAVIGATION ROW */}
      <div className="app-main-nav-container">
        <div className="app-main-nav-content">
          
          {/* LEFT: Logo/Brand */}
          <Link href="/" className="app-logo-link">
            <Image
              src="/unelma.png"
              alt="Unelma Platforms Logo"
              width={50}
              height={50}
              style={{ objectFit: "contain" }}
            />
            <h3>UNELMA Solutions</h3>
          </Link>
          
          {/* MIDDLE: Navigation Component */}
          <nav className="app-nav-wrapper">
             <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
          </nav>
          
          {/* RIGHT: Login/Profile/Logout Buttons */}
          <ul className="auth-controls">
            {isUserLoggedIn ? (
              <>
                <li>
                  <Link href="/profile" className="auth-button profile-button">
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="auth-button logout-button"
                    onClick={() => signOut({ callbackUrl: '/' })}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/register" className="auth-button register-button">
                    Register
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="auth-button login-button">
                    Login
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;