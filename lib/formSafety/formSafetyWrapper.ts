import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from './ratelimiting';
import { honeypotFieldCheck } from './honeypot';
import { HiddenField } from '@/types/formSafety.types';
import { corsHeaders } from './corsHeaders';

export function formSafety<formData extends object>(
  handler: (body: formData) => Promise<Response>,
) {
  return async function (req: NextRequest) {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';

    const limit = rateLimit(ip);
    if (limit) return limit;

    let body: formData = {} as formData;
    try {
      body = await req.json();
    } catch {}

    if (!honeypotFieldCheck(body as HiddenField)) {
      return new NextResponse(null, { status: 204, headers: corsHeaders() });
    }

    const response = await handler(body);

    return response.headers.get('Access-Control-Allow-Origin')
      ? response
      : new Response(await response.text(), {
          status: response.status,
          headers: corsHeaders(),
        });
  };
}
