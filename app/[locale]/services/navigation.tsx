'use client';

import Link from 'next/link';
import { FC } from 'react';

const Navigation: FC = () => { // what is this? do we need it? 
  const navLinks = [
    { name: 'Mobile Apps', path: '/home' },
    { name: 'UX/UI Design', path: '/about' },
    { name: 'Web Developer', path: '/career' },
    { name: 'Web Design', path: '/products' },


  ];

  return (
    <div>
      <nav className="bg-blue-100/90 rounded-xl px-6 py-6  shadow-lg mb-10 max-w-md mx-auto">
        <ul className="flex flex-col gap-4 md:flex-row md:space-x-10 md:justify-center  ">
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                href={link.path}
                className=" text-black block md:text-left font-medium text-center "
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
