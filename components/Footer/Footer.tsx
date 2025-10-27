
import Link from 'next/link';
import { FC } from 'react';

interface FooterProps {
  copyrightHolder: string;
}

const Footer: FC<FooterProps> = ({ copyrightHolder }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    
    <footer className="app-footer">
      
      <nav className="app-footer-nav">
        
        <Link href="/contact" className="app-footer-link">Contact Us</Link>
      </nav>

      <p className="app-copyright">
        &copy; {currentYear} {copyrightHolder}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;