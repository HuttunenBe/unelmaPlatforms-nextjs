

import './globals.css'; 
import Header from '@/components/Layout/Header/Header'; 
import Footer from '@/components/Layout/Footer/Footer'; 
import StoreProvider from '@/components/StoreProvider/StoreProvider';
import BackToTopButton from '@/components/Common/BackToTopButton/BackToTopButton';

import { NextAuthProvider } from '@/components/NextAuthProvider/NextAuthProvider';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Products', path: '/products'}
];

const IS_USER_LOGGED_IN = false; // Placeholder: This will be managed by AuthContext later

const COPYRIGHT_HOLDER = 'Space Frogs Inc. UNELMA Platforms';

// --- Root Layout Component ---

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <NextAuthProvider>
        <StoreProvider>
          
      <body>
        {/* Pass the static data into the Header */}
        <Header 
            navLinks={NAV_LINKS} 
            isUserLoggedIn={IS_USER_LOGGED_IN} 
            />
        
        {/* Main content area */}
        {/* <main style={{ minHeight: '100vh', padding: '20px' }}>{children}</main> */}
        <main className='w-full'> 
    {children}
</main>
        {/* Pass the static data into the Footer */}
        <Footer 
            copyrightHolder={COPYRIGHT_HOLDER} 
            />
            <BackToTopButton />
      </body>
      </StoreProvider>
      </NextAuthProvider>
            
    </html>
  );
}
