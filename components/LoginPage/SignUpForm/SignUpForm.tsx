'use client';

import Link from 'next/link';
import CountrySelect from '../CountrySelect/CountrySelect';
import { signUserUp } from '@/lib/actions/user.actions';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner'; // если есть

export default function SignUpForm() {
  const [state, formAction] = useActionState(signUserUp, {
    success: false,
    message: '',
  });

  const SignUpButton = () => {
    const { pending } = useFormStatus();
    return (
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-[#2e6f92] text-white p-4 hover:bg-[#265f7c] transition disabled:opacity-50 flex justify-center"
      >
        {pending ? <LoadingSpinner size="small" color="#fff" /> : 'Sign Up'}
      </button>
    );
  };

  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">

    <div className="max-w-md mx-auto m-8">
      <h2 className="text-center text-3xl mb-10 text-white-800">Register New Account</h2>

      <form
        action={formAction}
        className="flex flex-col rounded-md bg-blue-100 text-black p-11 gap-4"
        >
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your full name"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
          />

        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Choose a username"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
          />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="your@email.com"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
          />

        <CountrySelect />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="••••••••"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
          />

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="••••••••"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
          />

        <SignUpButton />
      </form>

      <div className="flex justify-center mt-4 text-white-500 text-sm">
        <Link href="/login" className="hover:underline">
          Already have an account?
        </Link>
      </div>

      {state.message && (
        <p
        className={`mt-3 text-center font-medium ${
          state.success ? 'text-green-600' : 'text-red-500'
        }`}
        >
          {state.message}
        </p>
      )}
    </div>
      </main>
  );
}
