'use client';

import Link from 'next/link';

export default function LoginForm() {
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
      <h2>Login To Your Account</h2>

      <form
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          width: '100%'
        }}
      >
        <label htmlFor="username">Username</label>
        <input type="text" name="username" required />

        <label htmlFor="password">Password</label>
        <input type="password" name="password" required />

        <button type="submit">Login</button>
      </form>

      <div>
          <label htmlFor="username">Remember Me</label>
          <input type="checkbox"/>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.5rem'}}>
        <Link href="/register">Create New account?</Link>
        <Link href="/forgot-password">Forgot Password?</Link>
      </div>

      <p>Success message placeholder</p>
    </div>
  );
}