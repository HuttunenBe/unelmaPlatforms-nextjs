'use client';

import Link from 'next/link';
import { FC } from 'react';
import { useState, useEffect, useRef } from 'react';
import { NavProps } from '@/types/navigation.types';

const Navigation: FC<NavProps> = ({ navLinks, isUserLoggedIn }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  {
    /*ref is to make close the mobile menu if user clicks outside the menu bar*/
  }

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      // function
      const target = event.target as HTMLElement; // get the clicken element

      if (
        mobileMenuOpen && // only run if menu is open
        !target.closest('.mobileMenu') && //outside menu click?
        !target.closest('.mobileMenuButton') //outside button click?
      ) {
        setMobileMenuOpen(false); // close
      }
    };

    document.addEventListener('mousedown', handleClick); //attach listener that listens to mouse click

    return () => {
      // cleanup effect reruns/component renders
      document.removeEventListener('mousedown', handleClick);
    };
  }, [mobileMenuOpen]); // run effect when menu state changes

  return (
    <nav className="desktopMenu">
      {navLinks.map(link => (
        <Link key={link.path} href={link.path} className="app-nav-link">
          {link.name}
        </Link>
        
      ))}
      {/* {!isUserLoggedIn && <Link className="app-nav-link" href="/register">Register</Link>} REMOVED THESE AND ADD IN HEADER REGISTER BUTTON -Jay */}


      {/** mobile menu part */}
      <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? '✖' : '☰'} {/* From open to close */}
      </button>

      {mobileMenuOpen && (
        <div ref={mobileMenuRef}>
          <ul>
            {navLinks.map(link => (
              <li key={link.path}>
                <Link href={link.path} onClick={() => setMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              </li>
            ))}
            {/* {!isUserLoggedIn && <Link href="/register">Register</Link>} LOOK ABOVE! THESE CAN BE DELETED? */} 
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
