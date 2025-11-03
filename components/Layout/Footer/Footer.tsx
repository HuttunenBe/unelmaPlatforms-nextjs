import Link from 'next/link';
import { FC } from 'react';
import SocialmediaLinks from '../../Common/SocialmediaLinks/SocialmediaLinks';

interface FooterProps {
  copyrightHolder: string;
}

const Footer: FC<FooterProps> = ({ copyrightHolder }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <nav className="app-footer-nav">
        <Link href="/contact" className="app-footer-link">
          Contact Us
        </Link>
      </nav>
      <p className="app-copyright">
        &copy; {currentYear} {copyrightHolder}. All rights reserved.
      </p>
      <SocialmediaLinks style={{ height: 40 }} />
    </footer>
  );
};

export default Footer;
