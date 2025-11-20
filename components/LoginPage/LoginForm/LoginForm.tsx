'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInFormSchema } from '@/lib/schemas/user.schema';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner'; // если у тебя уже есть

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
      router.push('/profile');
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center bg-white text-white">
      <div className="max-w-md mx-auto">
        <h2 className="text-center text-3xl mb-10 text-white-800">
          Login to Your Account
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col rounded-md bg-blue-100 text-black p-11 gap-4"
        >
          <label htmlFor="username">Username</label>
          <input
            type="text"
            name="username"
            placeholder="Your username"
            className="border border-gray-300 p-3 text-gray-200 rounded-md"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="border border-gray-300 p-3 text-gray-700 rounded-md"
            required
          />

          <div className="flex items-center gap-2">
            <input type="checkbox" id="remember" className="h-4 w-4" />
            <label htmlFor="remember" className="text-sm text-gray-700">
              Remember Me
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-[#2e6f92] text-white p-4 hover:bg-[#265f7c] transition flex justify-center"
          >
            {loading ? <LoadingSpinner size="small" color="#fff" /> : 'Sign In'}
          </button>

          {error && (
            <p className="text-red-500 text-center mt-2 text-sm">{error}</p>
          )}
        </form>

        <div className="flex flex-col items-center mt-4 text-white-700 text-sm gap-1">
          <Link href="/register" className="hover:underline">
            Create New Account?
          </Link>
          <Link href="/forgot-password" className="hover:underline">
            Forgot Password?
          </Link>
        </div>
      </div>
    </main>
  );
}
