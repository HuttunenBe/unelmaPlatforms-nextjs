'use client'; 

import Link from 'next/link';
import { FC } from 'react';
import SocialmediaLinks from '../../Common/SocialmediaLinks/SocialmediaLinks';
import Image from 'next/image';
// import { useMediaQuery } from '@/hooks/useMediaQuery'; 

interface FooterProps {
  copyrightHolder: string;
}

// Mock data (omitted for brevity)
const contactLinks = [ 
  { name: 'About Us', href: '/about' },
  { name: 'Partners', href: '/partners' },
  { name: 'For Business', href: '/business' },
  { name: 'Careers', href: '/careers' },
];
const resourceLinks = [ 
  { name: 'Help Center', href: '/help' },
  { name: 'Privacy & Terms', href: '/privacy' },
];
const accountLinks = [ 
  { name: 'Create an Account', href: '/register' },
  { name: 'Sign In', href: '/signin' },
  { name: 'Android App', href: '/android' },
  { name: 'iOS App', href: '/ios' },
  { name: 'Unsubscribe', href: '/unsubscribe'},
];

const Footer: FC<FooterProps> = ({ copyrightHolder }) => {
  const currentYear = new Date().getFullYear();
  // const isLargeScreen = useMediaQuery('(min-width: 1024px)'); // Not strictly needed for rendering but good for debugging

  return (
    <footer className="w-full bg-gray-900 text-white flex flex-col items-center py-12 md:py-16">
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        
        {/*Default grid is 3 columns, Desktop is 5 columns*/}
        <div 
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 pb-10 border-b border-gray-700
                     lg:gap-x-8"
        >
          
       
          <div className="flex flex-col items-start col-span-2 sm:col-span-3 lg:col-span-1">
            <Image
              src="/unelma.png" 
              alt="Company Logo"
              width={60}
              height={60}
              className="mb-4 w-auto h-auto"
            />
            <div className="mb-6">
                <SocialmediaLinks style={{ height: 40 }} />
            </div>
          </div>
          
       
          <div className="flex flex-col">
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Address</h4>
              <p className="text-gray-400 text-sm"> 
              Unelma Platforms OÜ, <br />
              Tallinn, Estonia region 10111, <br />
              Estonia. Company <br />
              Registry code: 16069962
              </p>
          </div>

          
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Contact</h4>
            <nav className="flex flex-col space-y-2">
              {accountLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

         
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Company</h4>
            <nav className="flex flex-col space-y-2">
              {contactLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Resources</h4>
            <nav className="flex flex-col space-y-2">
              {resourceLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

        </div>

       
        <div className="text-center pt-8">
          <p className="text-sm text-gray-400">
              &copy; {currentYear} {copyrightHolder}. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;