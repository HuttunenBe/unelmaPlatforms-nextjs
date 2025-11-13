'use client'; 

import Link from 'next/link';
import { FC, useState } from 'react'; 
import Navigation from './Navigation';
import { HeaderProps } from '@/types/navigation.types';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';

const Header: FC<HeaderProps> = ({ navLinks }) => {
  const { data: session } = useSession();
  const isUserLoggedIn = !!session;
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
  
    <header className="sticky top-0 z-50 bg-white shadow-md">
      
      {/* 1. TOP ROW: Newsletter CTA */}
      <div className="bg-gray-100 text-xs py-2 px-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-2">
          <p className="text-gray-600">
            BE THE FIRST TO KNOW! SIGN UP FOR OUR NEWSLETTER TODAY!
          </p>
          <Link href="/#newsletter-signup" className="font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded px-2.5 py-1 transition duration-200">
            Subscribe
          </Link>
        </div>
      </div>
      
      {/* 2. MAIN NAVIGATION ROW */}
      <div className="max-w-7xl mx-auto py-3 px-4 lg:px-8 flex items-center justify-between">
          
          {/* LEFT: Logo/Brand */}
          <Link href="/" className="flex items-center text-gray-900 gap-2">
            <Image
              src="/unelma.png"
              alt="Unelma Platforms Logo"
              width={50}
              height={50}
              style={{ objectFit: "contain" }}
            />
            <h3 className="text-xl font-bold">UNELMA Solutions</h3>
          </Link>
          
          {/* MIDDLE: Navigation Component (Desktop) */}
         
          <nav className="hidden md:flex grow justify-center w-full p-0 m-0">
           
             <Navigation navLinks={navLinks} isUserLoggedIn={isUserLoggedIn} />
          </nav>
          
          {/* RIGHT: Login/Profile/Logout Buttons (Desktop) */}
         
          <ul className="hidden md:flex items-center list-none p-0 m-0 gap-3">
            {isUserLoggedIn ? (
              <>
                <li>
                  <Link href="/profile" className="px-3 py-1.5 border border-transparent text-gray-800 hover:text-blue-600 rounded transition duration-200">
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
                    onClick={() => signOut({ callbackUrl: '/' })}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/register" className="px-3 py-1.5 border border-gray-400 text-gray-800 rounded hover:border-blue-600 transition duration-200">
                    Register
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200">
                    Login
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* 💥 Hamburger Button for Mobile 💥 */}
         
          <button onClick={toggleMenu} className="md:hidden text-gray-800 hover:text-blue-600 p-2 z-50">
             {isMenuOpen ? (
                 // Close Icon (X)
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
             ) : (
                 // Hamburger Icon
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
             )}
          </button>
      </div>

      {/* MOBILE MENU PANEL */}
     
      {isMenuOpen && (
          
          <div className="md:hidden border-t border-gray-200 bg-white shadow-lg pb-4">
              <nav className="flex flex-col items-start px-4 pt-4 space-y-3">
                
                {/* Re-use Navigation with mobileView prop for vertical links */}
                <Navigation navLinks={navLinks.map(link => ({...link, onClick: closeMenu}))} isUserLoggedIn={isUserLoggedIn} mobileView={true} />
                
                {/* Mobile Auth Buttons (styled for column layout) */}
                <div className="flex flex-col space-y-2 pt-4 w-full">
                    {isUserLoggedIn ? (
                        <>
                            <Link href="/profile" onClick={closeMenu} className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 rounded border border-gray-300">
                                Profile
                            </Link>
                            <button
                                className="w-full text-left px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                onClick={() => { signOut({ callbackUrl: '/' }); closeMenu(); }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/register" onClick={closeMenu} className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 rounded border border-gray-300">
                                Register
                            </Link>
                            <Link href="/login" onClick={closeMenu} className="w-full text-left px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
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