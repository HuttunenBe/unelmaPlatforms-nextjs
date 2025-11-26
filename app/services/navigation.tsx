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
    <div>
      <nav className="bg-gray-100/80 backdrop-blur-md px-8 py-4 rounded-xl shadow-lg mb-10">
        <ul className="flex justify-center space-x-10">
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                href={link.path}
                className="text-gray-800 font-medium hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
   
    </div>
  );
};

export default Navigation;
