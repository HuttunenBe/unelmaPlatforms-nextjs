'use client';

import { useSession, signOut } from "next-auth/react";

export default function Page() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Not logged in</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', marginTop: '2rem' }}>
      <h2>Welcome, {session.user?.name || session.user?.email}!</h2>
      <p>Logged in as {session.user?.email}</p>
      <button
        onClick={() => signOut({ callbackUrl: '/' })}
        style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
      >
        Logout
      </button>
    </div>
  );
}

