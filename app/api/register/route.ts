import { NextRequest, NextResponse } from 'next/server';
import { signUpFormSchema } from '@/lib/schemas/user.schema';
import { formatError } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const user = signUpFormSchema.parse(body);
    const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: user.username,
        email: user.email,
        password: user.password,
        name: user.name,
        country: user.country,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json({ success: false, message: data?.error?.message || 'Registration failed' }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: formatError(error) }, { status: 400 });
  }
}
