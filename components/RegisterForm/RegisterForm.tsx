'use client';

import Link from 'next/link';
import CountrySelect from '../CountrySelect/CountrySelect';

export default function RegisterForm() {
  return (
     <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '30rem',
        margin: '3rem auto',
      }}
    >
      <h2>Register New Account</h2>

     <form
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          width: '100%'
        }}
      >
        <label htmlFor="name">Name</label>
        <input type="text" name="name" required />

        <label htmlFor="username">Username</label>
        <input type="text" name="username" required />

        <label htmlFor="email">Email</label>
        <input type="text" name="email" required />

        <CountrySelect />

        <label htmlFor="password">Password</label>
        <input type="password" name="password" required />

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input type="password" name="confirmPassword" required />

        <button type="submit">Register</button>
      </form>

      <Link href="/login">Already have an account?</Link>

      <p>Success message placeholder</p>
    </div>
  );
}
