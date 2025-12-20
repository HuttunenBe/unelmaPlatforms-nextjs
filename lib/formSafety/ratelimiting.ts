const INTERVAL = 60_000;
const LIMIT = 10;
const requests = new Map<string, { count: number; firstRequest: number }>();

import { NextResponse } from 'next/server';

export function rateLimit(ip: string) {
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

    return new NextResponse(
      JSON.stringify({ message: 'Too many requests. Try again later.' }),
      {
        status: 429,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  return null;
}
