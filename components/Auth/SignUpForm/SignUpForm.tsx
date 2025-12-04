'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CountrySelect from '../CountrySelect/CountrySelect';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import { signUpFormSchema } from '@/lib/schemas/user.schema';
import { showErrorMessage, showSuccessMessage } from '@/components/Common/SweetAlert/SweetAlert';

export default function SignUpForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const form = new FormData(e.currentTarget);
    const name = form.get('name') as string;
    const username = form.get('username') as string;
    const email = form.get('email') as string;
    const country = form.get('country') as string;
    const password = form.get('password') as string;
    const confirmPassword = form.get('confirmPassword') as string;

    const parsed = signUpFormSchema.safeParse({ name, username, email, country, password, confirmPassword });

    if (!parsed.success) {
      setError(parsed.error.issues.map(i => i.message).join(', '));
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, username, email, country, password, confirmPassword }),
      });

      if (!res.ok) {
        showErrorMessage('Registration failed');
        setLoading(false);
        return;
      }

      showSuccessMessage('Registered successfully! Logging in…');

      const loginRes = await signIn('credentials', {
        redirect: false,
        identifier: email,
        password,
      });

      if (loginRes?.error) {
        showErrorMessage(loginRes.error);
      } else {
        router.push('/');
      }
    } catch (err) {
      console.error(err)
      showErrorMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white text-primary-shade-70 rounded-xl shadow-lg p-6 sm:p-8 md:p-10">
      <h2 className="text-center text-3xl text-primary-shade-70 mb-4 sm:mb-6">Create Your Account</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">

        <div>
          <label htmlFor="name" className="text-sm text-primary-shade-70">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="John Doe"
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="username" className="text-sm text-primary-shade-70">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Choose a username"
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm text-primary-shade-70">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@email.com"
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <CountrySelect />

        <div>
          <label htmlFor="password" className="text-sm text-primary-shade-70">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="text-sm text-primary-shade-70">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="••••••••"
            className="w-full mt-1 p-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-5 bg-primary text-white font-semibold rounded-lg flex justify-center disabled:opacity-50"
        >
          {loading ? <LoadingSpinner size="small" color="#fff" /> : 'Sign Up'}
        </button>

        {error && <p className="text-red-400 text-center text-sm">{error}</p>}
        {success && <p className="text-green-400 text-center text-sm">{success}</p>}

      </form>

      <div className="mt-6 text-center text-sm text-primary-shade-70">
        <Link href="/login" className="hover:underline">Already have an account?</Link>
      </div>
    </div>
  );
}
