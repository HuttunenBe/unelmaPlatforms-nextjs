'use client';

import Link from 'next/link';
import CountrySelect from '../CountrySelect/CountrySelect';
import { signUserUp } from '@/lib/actions/user.actions';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';

export default function SignUpForm() {
  const [state, formAction] = useActionState(signUserUp, {
    success: false,
    message: '',
  });

  const SignUpButton = () => {
    const { pending } = useFormStatus();
    return (
      <button type="submit" disabled={pending}>
        {pending ? 'Submitting...' : 'Sign Up'}
      </button>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '30rem', margin: '3rem auto' }}>
      <h2>Register New Account</h2>

      <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="username">Username</label>
        <input type="text" id="username" name="username" required />

        <label htmlFor="email">Email</label>
        <input type="text" id="email" name="email" required />

        <CountrySelect />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" required />

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input type="password" id="confirmPassword" name="confirmPassword" required />

        <SignUpButton />
      </form>

      <Link href="/login">Already have an account?</Link>

      {state.message && (
        <p style={{ color: state.success ? 'green' : 'red', marginTop: '1rem' }}>
          {state.message}
        </p>
      )}
    </div>
  );
}
