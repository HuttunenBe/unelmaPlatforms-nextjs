'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInFormSchema } from '@/lib/schemas/user.schema';

export default function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const username = form.get('username') as string;
    const password = form.get('password') as string;

    const parsed = signInFormSchema.safeParse({ username, password });
    if (!parsed.success) {
      setError(parsed.error.issues.map(e => e.message).join(', '));
      setLoading(false);
      return;
    }

    const res = await signIn('credentials', {
      redirect: false,
      identifier: username,
      password,
    });

    setLoading(false);

    if (res?.error) {
      setError(res.error);
    } else {
      console.log('Login successful!');
      router.push('/profile');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '30rem', margin: '3rem auto' }}>
      <h2>Login To Your Account</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
        <label htmlFor="username">Username</label>
        <input type="text" name="username" required />

        <label htmlFor="password">Password</label>
        <input type="password" name="password" required />

        <button type="submit" disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>

      <div>
        <label htmlFor="remember">Remember Me</label>
        <input type="checkbox" id="remember" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.5rem' }}>
        <Link href="/register">Create New Account?</Link>
        <Link href="/forgot-password">Forgot Password?</Link>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center', marginTop: '0.5rem' }}>{error}</p>}
    </div>
  );
}
