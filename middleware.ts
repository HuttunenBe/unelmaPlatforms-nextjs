import { NextResponse, NextRequest } from 'next/server';

const MIN_HUMAN_TIME = 1000;
const INTERVAL = 60_000;
const LIMIT = 10;
const requests = new Map<string, { count: number; firstRequest: number }>();

/* Honeypot timestamp check
function checkHoneypotTimestamp(tsValue?: string) {
  if (!tsValue) return false;
  const ts = parseInt(tsValue, 10);
  if (isNaN(ts)) return false;
  return Date.now() - ts >= MIN_HUMAN_TIME;
}
*/
export async function middleware(req: NextRequest) {/*
  const ip = req.headers.get('x-forwarded-for') || 'unknown';

  // Rate limiting with ip
  if (!requests.has(ip))
    requests.set(ip, { count: 0, firstRequest: Date.now() });
  const data = requests.get(ip)!;

  if (Date.now() - data.firstRequest > INTERVAL) {
    data.count = 0;
    data.firstRequest = Date.now();
  }

  data.count += 1;
  requests.set(ip, data);

  if (data.count > LIMIT) {
    const response = NextResponse.json(
      { message: 'Too many requests. Try again later.' },
      { status: 429 },
    );
    response.headers.set(
      'Access-Control-Allow-Origin',
      'http://localhost:3000',
    );
    return response;
  }
/*
  // Honeypot for POST
  if (req.method === 'POST') {
    try {
      const body = await req.json();
      if (body.unelma || !checkHoneypotTimestamp(body.timeStamp)) {
        const response = new NextResponse(null, { status: 204 });
        response.headers.set(
          'Access-Control-Allow-Origin',
          'http://localhost:3000',
        );
        return response;
      }
    } catch {}
  }

  // CORS headers
  const response = NextResponse.next();
  response.headers.set('Access-Control-Allow-Origin', 'http://localhost:3000');
  response.headers.set('Access-Control-Allow-Credentials', 'true');
  response.headers.set(
    'Access-Control-Allow-Methods',
    'GET,DELETE,PATCH,POST,PUT',
  );
  response.headers.set(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
  );

  return response;
  */
}

export const config = {
  matcher: '/api/:path*',
};