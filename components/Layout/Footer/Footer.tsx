import Link from 'next/link';
import { FC } from 'react';
import SocialmediaLinks from '../../Common/SocialmediaLinks/SocialmediaLinks';
import Image from 'next/image';

interface FooterProps {
  copyrightHolder: string;
}

// Mock data for internal links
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

// New data for account/app links
const accountLinks = [
    { name: 'Create an Account', href: '/register' },
    { name: 'Sign In', href: '/signin' },
    { name: 'Android App', href: '/android' },
    { name: 'iOS App', href: '/ios' },
    { name: 'Unsubscribe', href: '/unsubscribe'},
];

const Footer: FC<FooterProps> = ({ copyrightHolder }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-900 text-white flex flex-col items-center py-16 app-footer">
      <div className="w-full max-w-6xl mx-auto px-10">
        
        {/* 5-Column Grid Layout: FORCED WITH INLINE STYLE for reliability */}
        <div 
          className="grid gap-y-10 lg:gap-x-12 pb-10 border-b border-gray-700"
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' 
          }}
        >
          
          {/* Column 1: Logo, Social Media, Copyrights */}
          <div className="flex flex-col items-start">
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

        {/* Column 2: Address */}
        <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Address</h4>
        
            <p className="text-gray-400 text-sm"> 
            Unelma Platforms OÜ, <br />
            Tallinn, Estonia region 10111, <br />
            Estonia. Company <br />
            Registry code: 16069962
            </p>
          </div>

          {/* Column 3: Contact Info  */}
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Contact</h4>
            <nav className="flex flex-col space-y-2">
              {accountLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors app-footer-link">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 4: Company Links */}
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Company</h4>
            <nav className="flex flex-col space-y-2">
              {contactLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors app-footer-link">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          
          {/* Column 5: Resources Links */}
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Resources</h4>
            <nav className="flex flex-col space-y-2">
              {resourceLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors app-footer-link">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

        </div>

        {/* Small Bottom Text */}
        <div className="text-center pt-8">
        <p className="text-sm text-gray-400 app-copyright">
              &copy; {currentYear} {copyrightHolder}. All rights reserved.
            </p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;