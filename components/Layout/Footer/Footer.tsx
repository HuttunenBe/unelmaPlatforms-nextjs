'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FC } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

interface FooterProps {
  copyrightHolder: string;
}

const LOCALES = ['en', 'fi'] as const;
type Locale = (typeof LOCALES)[number];

type FooterLinkId =
  | 'aboutUnelma'
  | 'partners'
  | 'forBusiness'
  | 'careers'
  | 'createAccount'
  | 'signIn'
  | 'androidApp'
  | 'iosApp'
  | 'helpCenter'
  | 'privacyTerms';

const contactLinks: { id: FooterLinkId; href: string }[] = [
  { id: 'createAccount', href: '/register' },
  { id: 'signIn', href: '/login' },
  { id: 'androidApp', href: '/underConstruction' },
  { id: 'iosApp', href: '/underConstruction' },
];

const companyLinks: { id: FooterLinkId; href: string }[] = [
  { id: 'aboutUnelma', href: '/about' },
  { id: 'partners', href: '/underConstruction' },
  { id: 'forBusiness', href: '/underConstruction' },
  { id: 'careers', href: '/underConstruction' },
];

const resourceLinks: { id: FooterLinkId; href: string }[] = [
  { id: 'helpCenter', href: '/underConstruction' },
  { id: 'privacyTerms', href: '/underConstruction' },
];

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/unelmaplatforms',
    src: '/footer/face.svg',
  },
  {
    name: 'Linkedin',
    href: 'https://www.linkedin.com/company/unelma-platforms/',
    src: '/footer/lin.svg',
  },
  {
    name: 'X',
    href: 'https://x.com/unelmaplatforms',
    src: '/footer/x.svg',
  },
];

const Footer: FC<FooterProps> = ({ copyrightHolder }) => {
  const year = new Date().getFullYear();
  const pathname = usePathname() || '/';
  const t = useTranslations('Footer');

  // detect current locale from URL
  const segments = pathname.split('/').filter(Boolean);
  let currentLocale: Locale | null = null;

  if (segments[0] && LOCALES.includes(segments[0] as Locale)) {
    currentLocale = segments[0] as Locale;
  }

  // prefix internal links with locale, e.g. /en/about
  const withLocale = (href: string) => {
    if (!currentLocale) return href;
    if (href.startsWith('http') || href.startsWith('#')) return href;

    const raw = href.startsWith('/') ? href.slice(1) : href;
    const parts = raw.split('/').filter(Boolean);

    if (parts[0] && LOCALES.includes(parts[0] as Locale)) {
      return href; // already localized
    }

    return `/${currentLocale}/${raw}`;
  };

  return (
    <footer className="w-full bg-white text-white-shade-60 border-t border-white-shade-30">
      <div className="w-full max-w-6xl mx-auto px-6 py-10 md:px-8 md:py-12 lg:px-10 lg:py-14">
        <div
          className="
    grid grid-cols-3 gap-y-10 gap-x-8
    md:grid-cols-[max-content_max-content_max-content_max-content_max-content]
    md:justify-between md:gap-x-0
  "
        >
          {/* LOGO */}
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
                    className="transition duration-200 hover:brightness-70 ease-out h-auto w-auto"
                  />
                </Link>
              ))}
            </div>

            <p className="text-xs md:text-xs leading-relaxed">
              Copyright &copy; {year} by {copyrightHolder}.
              <br />
              {t('copyrightAllRightsReserved')}
            </p>
          </div>

          {/* ADDRESS */}
          <div className="order-1 md:order-2 text-left">
            <h4 className="font-semibold mb-3 text-white-shade-70 text-xs md:text-sm">
              {t('addressHeading')}
            </h4>
            <p className="text-xs md:text-sm leading-relaxed">
              {t('addressLine1')}
              <br />
              {t('addressLine2')}
              <br />
              {t('addressLine3')}
              <br />
              <br />
              {t('addressLine4')}
            </p>
          </div>

          {/* CONTACT */}
          <div className="order-2 md:order-3 text-left">
            <h4 className="font-semibold mb-3 text-white-shade-70 text-xs md:text-sm">
              {t('contactHeading')}
            </h4>
            <nav className="flex flex-col gap-1.5 text-xs md:text-sm">
              {contactLinks.map(link => (
                <Link
                  key={link.id}
                  href={withLocale(link.href)}
                  className="hover:text-black transition duration-200"
                >
                  {t(`contact.${link.id}` as const)}
                </Link>
              ))}
            </nav>
          </div>

          {/* COMPANY */}
          <div className="order-3 md:order-4 text-left">
            <h4 className="font-semibold mb-3 text-white-shade-70 text-xs md:text-sm">
              {t('companyHeading')}
            </h4>
            <nav className="flex flex-col gap-1.5 text-xs md:text-sm">
              {companyLinks.map(link => (
                <Link
                  key={link.id}
                  href={withLocale(link.href)}
                  className="hover:text-black transition duration-200"
                >
                  {t(`company.${link.id}` as const)}
                </Link>
              ))}
            </nav>
          </div>

          {/* RESOURCES */}
          <div className="order-5 md:order-5 text-left">
            <h4 className="font-semibold mb-3 text-white-shade-70 text-xs md:text-sm">
              {t('resourcesHeading')}
            </h4>
            <nav className="flex flex-col gap-1.5 text-xs md:text-sm">
              {resourceLinks.map(link => (
                <Link
                  key={link.id}
                  href={withLocale(link.href)}
                  className="hover:text-black transition duration-200"
                >
                  {t(`resources.${link.id}` as const)}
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
