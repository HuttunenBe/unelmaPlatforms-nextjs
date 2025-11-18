'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FC } from 'react';

interface FooterProps {
  copyrightHolder: string;
}

const contactLinks = [
  { name: 'About Unelma', href: '/about' },
  { name: 'Partners', href: '/partners' },
  { name: 'For business', href: '/business' },
  { name: 'Careers', href: '/careers' },
];

const resourceLinks = [
  { name: 'Help center', href: '/help' },
  { name: 'Privacy & terms', href: '/privacy' },
];

const accountLinks = [
  { name: 'Create account', href: '/register' },
  { name: 'Sign In', href: '/signin' },
  { name: 'Android app', href: '/android' },
  { name: 'iOS app', href: '/ios' },
];

const socialLinks = [
  {
    name: 'Facebook',
    href: '#',
    src: '/footer/face.svg',
  },
  {
    name: 'Instagram',
    href: '#',
    src: '/footer/insta.svg',
  },
  {
    name: 'X',
    href: '#',
    src: '/footer/x.svg',
  },
];

const Footer: FC<FooterProps> = ({ copyrightHolder }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-white text-gray-600 border-t border-gray-300">
      <div className="w-full max-w-6xl mx-auto px-6 py-10 md:px-10 md:py-14">
        {/* Mobile: 3 cols, Desktop: 5 cols (same layout as before) */}
        <div className="grid gap-y-10 gap-x-8 grid-cols-3 md:grid-cols-5">
          {/* Logo + socials + copyright 
              Mobile: 2nd row, spans 2 cols
              Desktop: 1st column (same as before)
          */}
          <div className="order-4 col-span-2 md:col-span-1 md:order-1 flex flex-col items-start">
            <Image
              src="/footer/unelma.png"
              width={140}
              height={50}
              alt="Unelma Platforms logo"
              className="mb-4 h-auto w-auto"
            />

            <div className="flex items-center gap-3 mb-4">
              {socialLinks.map(social => (
                <Link key={social.name} href={social.href}>
                  <Image
                    src={social.src}
                    alt={social.name}
                    width={22}
                    height={22}
                    className="opacity-90 hover:opacity-100 transition"
                  />
                </Link>
              ))}
            </div>

            <p className="text-xs md:text-[11px] leading-relaxed">
              Copyright &copy; {year} by {copyrightHolder}.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Address 
              Mobile: 1st row, 1st col
              Desktop: 2nd column (same as before)
          */}
          <div className="order-1 md:order-2 text-left">
            <h4 className="font-semibold mb-3 text-gray-700 text-sm md:text-xs">
              Address
            </h4>
            <p className="text-xs md:text-[11px] leading-relaxed">
              Unelma Platforms OÜ,
              <br />
              Tallinn, Estonia region 10111,
              <br />
              Estonia. Company
              <br />
              Registry code: 16069962
            </p>
          </div>

          {/* Contact us 
              Mobile: 1st row, 2nd col
              Desktop: 3rd column (same as before)
          */}
          <div className="order-2 md:order-3 text-left">
            <h4 className="font-semibold mb-3 text-gray-700 text-sm md:text-xs">
              Contact us
            </h4>
            <nav className="flex flex-col gap-1.5 text-xs md:text-[11px]">
              {accountLinks.map(link => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-black transition"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company 
              Mobile: 1st row, 3rd col
              Desktop: 4th column (same as before)
          */}
          <div className="order-3 md:order-4 text-left">
            <h4 className="font-semibold mb-3 text-gray-700 text-sm md:text-xs">
              Company
            </h4>
            <nav className="flex flex-col gap-1.5 text-xs md:text-[11px]">
              {contactLinks.map(link => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-black transition"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Resources 
              Mobile: 2nd row, last col (after logo block)
              Desktop: 5th column (same as before)
          */}
          <div className="order-5 md:order-5 text-left">
            <h4 className="font-semibold mb-3 text-gray-700 text-sm md:text-xs">
              Resources
            </h4>
            <nav className="flex flex-col gap-1.5 text-xs md:text-[11px]">
              {resourceLinks.map(link => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-black transition"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
