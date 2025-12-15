import createMiddleware from 'next-intl/middleware';
import { LOCALES, DEFAULT_LOCALE } from './i18n/locales';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
});
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/api')) return NextResponse.next();

  return intlMiddleware(req);
}

export const config = {
  matcher: [
    //'/((?!_next|.*\\..*).*)',
    '/((?!_next|.*\\..*).*)',
  ],
};

/*import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LOCALES, DEFAULT_LOCALE } from './i18n/locales';

const intlMiddleware = createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
});

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

    if (pathname.startsWith('/api/auth') || pathname.startsWith('/api/chat')) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/api')) {
    const url = req.nextUrl.clone();
    url.pathname = `/api/proxy${url.pathname.replace('/api', '')}`;

    return NextResponse.rewrite(url);
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: [
     //'/((?!_next|.*\\..*).*)',
    '/((?!_next|.*\\..*|\\([aA]uth\\)).*)',
    '/api/:path*',
  ],
};

/*import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  return NextResponse.next();
} // Does nothing but site failes without this 
 


*/
