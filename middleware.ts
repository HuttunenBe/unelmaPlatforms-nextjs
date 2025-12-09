import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  /*
  const url = req.nextUrl.clone();
  url.pathname = `/api/proxy${url.pathname.replace('/api', '')}`;

  return NextResponse.rewrite(url);
}*/
  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
