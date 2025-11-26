'use client';

import Link from 'next/link';
import { FC } from 'react';

const Navigation: FC = () => {
  const navLinks = [
    { name: 'Mobile Apps', path: '/home' },
    { name: 'UX/UI Design', path: '/about' },
    { name: 'Web Developer', path: '/career' },
    { name: 'Web Design', path: '/products' },
  ];

  return ( 
    <nav className="bg-gray-100 px-6 py-4 shadow-md mb-5">
      <ul className="flex justify-center space-x-8">
        {navLinks.map(link => (
          <li key={link.path}>
            <Link href={link.path} className="text-gray-800 font-medium">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
