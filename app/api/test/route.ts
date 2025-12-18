import { NextResponse } from 'next/server';
import { formSafety } from '@/lib/formSafety/formSafetyWrapper';

export const POST = formSafety(async (body) => {
  return NextResponse.json({ ok: true, body });
});

export const OPTIONS = () =>
  new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
