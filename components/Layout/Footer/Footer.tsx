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
      <div className="w-full max-w-6xl mx-auto px-10 py-14">
        <div className="grid gap-y-12 md:grid-cols-5">
          <div className="flex flex-col items-start">
            <Image
              src="/footer/unelma.png"
              width={140}
              height={50}
              alt="Unelma Platforms logo"
              className="mb-4"
            />

            <div className="flex items-center gap-4 mb-6">
              {socialLinks.map(social => (
                <Link key={social.name} href={social.href}>
                  <Image
                    src={social.src}
                    alt={social.name}
                    width={25}
                    height={25}
                    className="opacity-90 hover:opacity-100 transition"
                  />
                </Link>
              ))}
            </div>

            <p className="text-sm leading-relaxed">
              Copyright © {year} by {copyrightHolder}.
              <br />
              All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-700">Address</h4>
            <p className="text-sm leading-relaxed">
              Unelma Platforms OÜ,
              <br />
              Tallinn, Estonia region 10111,
              <br />
              Estonia. Company
              <br />
              Registry code: 16069962
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-700">Contact us</h4>
            <nav className="flex flex-col gap-2 text-sm">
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

          <div>
            <h4 className="font-semibold mb-4 text-gray-700">Company</h4>
            <nav className="flex flex-col gap-2 text-sm">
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

          <div>
            <h4 className="font-semibold mb-4 text-gray-700">Resources</h4>
            <nav className="flex flex-col gap-2 text-sm">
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
