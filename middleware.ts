import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// i18n language plugin thingy:

const intlMiddleware = createMiddleware({
  locales: ['en', 'fi', 'ru'],    //add here more languages, if needed
  defaultLocale: 'en',
  localePrefix: 'always' // ensures URLs like /en, /fi
});

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Keep existing /api behavior
  if (pathname.startsWith('/api')) {
    /*
    const url = req.nextUrl.clone();
    url.pathname = `/api/proxy${url.pathname.replace('/api', '')}`;

    return NextResponse.rewrite(url);
    */
    return NextResponse.next();
  }

  // For all non-API routes, use next-intl
  return intlMiddleware(req);
}

export const config = {
  matcher: [
    '/((?!_next|.*\\..*).*)', 
    '/api/:path*'             
  ]
};
