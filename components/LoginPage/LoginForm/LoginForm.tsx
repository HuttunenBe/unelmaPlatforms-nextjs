'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInFormSchema } from '@/lib/schemas/user.schema';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';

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
      router.push('/');
    }
  };

  return (
    <div
      className="
        w-full max-w-md 
        bg-[#0e2839] text-white 
        rounded-xl shadow-lg
        p-6 sm:p-8 md:p-10 
      "
    >

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">

        <div>
          <label htmlFor="username" className="text-sm text-gray-200">
            Username
          </label>
          <input
            type="text"
            name="username"
            placeholder="Your username"
            className="
              w-full mt-1 p-3 
              rounded-lg border border-gray-300
              bg-white text-gray-800 
              focus:ring-2 focus:ring-primary
            "
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm text-gray-200">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            className="
              w-full mt-1 p-3 
              rounded-lg border border-gray-300
              bg-white text-gray-800 
              focus:ring-2 focus:ring-primary
            "
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" id="remember" className="h-4 w-4" />
          <label htmlFor="remember" className="text-sm text-gray-300">
            Remember Me
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="
            w-full py-3 px-5 
            bg-primary text-white font-semibold 
            rounded-lg hover:bg-[#256c9d] 
            transition flex justify-center
          "
        >
          {loading ? <LoadingSpinner size="small" color="#fff" /> : 'Sign In'}
        </button>

        {error && (
          <p className="text-red-400 text-center text-sm">{error}</p>
        )}
      </form>

      <div className="mt-6 flex flex-col items-center text-sm text-gray-300 gap-1">
        <Link href="/register" className="hover:underline">
          Create New Account?
        </Link>
        <Link href="/forgot-password" className="hover:underline">
          Forgot Password?
        </Link>
      </div>
    </div>
  );
}
