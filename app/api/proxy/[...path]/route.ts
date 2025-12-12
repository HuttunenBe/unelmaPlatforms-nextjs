import { NextRequest, NextResponse } from 'next/server';

const MIN_HUMAN_TIME = 1000;
const INTERVAL = 60_000;
const LIMIT = 10;
const requests = new Map<string, { count: number; firstRequest: number }>();

interface ProxyBody {
  timeStamp?: string;
  unelma?: unknown;
} // move later

// Honeypot timestamp check
function checkHoneypotTimestamp(tsValue?: string) {
  if (!tsValue) return false;
  const ts = parseInt(tsValue, 10);
  if (isNaN(ts)) return false;
  return Date.now() - ts >= MIN_HUMAN_TIME;
}

export async function POST(req: NextRequest) {
  return NextResponse.json({ ok: true });
  const ip = req.headers.get('x-forwarded-for') || 'unknown';

  // Rate limiting with ip
  if (!requests.has(ip)) {
    requests.set(ip, { count: 0, firstRequest: Date.now() });
  }
  const data = requests.get(ip)!;

  if (Date.now() - data.firstRequest > INTERVAL) {
    data.count = 0;
    data.firstRequest = Date.now();
  }

  data.count++;
  requests.set(ip, data);

  if (data.count > LIMIT) {
    return NextResponse.json(
      { message: 'Too many requests. Try again later.' },
      {
        status: 429,
        headers: { 'Access-Control-Allow-Origin': 'http://localhost:3000' },
      },
    );
  }

  let body: ProxyBody = {};
  try {
    body = (await req.json()) as ProxyBody;
  } catch {
    body = {};
  }
  // Honeupot check field
  if (body.unelma || !checkHoneypotTimestamp(body.timeStamp)) {
    return new NextResponse(null, {
      status: 204,
      headers: { 'Access-Control-Allow-Origin': 'http://localhost:3000' },
    });
  }

  return NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': 'http://localhost:3000',
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE',
        'Access-Control-Allow-Headers':
          'X-CSRF-Token, X-Requested-With, Accept, Content-Type',
      },
    },
  );
}

//return new NextResponse('placeholder', { status: 200 });
