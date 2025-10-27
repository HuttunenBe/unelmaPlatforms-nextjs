
import Link from 'next/link';
import { FC } from 'react';

interface NavLink {
  name: string;
  path: string;
}

interface HeaderProps {
  navLinks: NavLink[]; 
  isUserLoggedIn: boolean;
}

const Header: FC<HeaderProps> = ({ navLinks, isUserLoggedIn }) => {
  return (
   
    <header className="app-header">
  
      <Link href="/" className="app-header-logo-link">
        <h1>UNELMA Solutions</h1>
      </Link>

     
      <nav className="app-nav">
        {navLinks.map((link) => (
          
          <Link key={link.path} href={link.path} className="app-nav-link">
            {link.name}
          </Link>
        ))}
       
        <button className="auth-button">
          {isUserLoggedIn ? 'Profile / Logout' : 'Login'}
        </button>
      </nav>
    </header>
  );
};

export default Header;