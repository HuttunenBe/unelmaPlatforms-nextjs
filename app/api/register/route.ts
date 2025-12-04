import { NextRequest, NextResponse } from 'next/server';
import { signUpFormSchema } from '@/lib/schemas/user.schema';
import { formatError } from '@/lib/utils';

export async function POST(req: NextRequest) {
  console.log("ENTERING THE FUNCTION")
  try {
    console.log(1)
    const body = await req.json();
console.log(2)
    const user = signUpFormSchema.parse(body);
console.log(3)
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
console.log(4)
    const data = await res.json();

    console.log(5)

    if (!res.ok) {
      return NextResponse.json({ success: false, message: data?.error?.message || 'Registration failed' }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, message: formatError(error) }, { status: 400 });
  }
}
