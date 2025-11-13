'use client';

import Link from 'next/link';
import { FC } from 'react';

import { NavProps } from '@/types/navigation.types';

// Extend NavProps (assuming you have a definition for NavProps)
// For now, we'll assume the prop is passed directly.

interface NavigationProps extends NavProps {
  
  mobileView?: boolean; 
}


const Navigation: FC<NavigationProps> = ({ navLinks, mobileView }) => {
  
  
  // Choose styling based on the mobileView prop
  const listClasses = mobileView 
    ? "flex flex-col space-y-3" 
    : "flex gap-10";          

  return (
    
    
    <ul className={listClasses}>
      {navLinks.map(link => (
        <li key={link.path}>
          {/* Apply mobile-specific link styles if needed */}
          <Link 
            href={link.path} 
            className={`
                text-gray-800 hover:text-blue-600 font-medium transition duration-200
                ${mobileView ? 'block w-full text-left py-2' : ''}
            `}
          >
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Navigation;