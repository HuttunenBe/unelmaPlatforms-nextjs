/*'use client';
import { useState } from 'react';
import Preferences from '@/components/Newsletter/Preferences';

export default function PreferencesPage() {
  const [email, setEmail] = useState('');

  return (
    <div className="py-20 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Manage Your Newsletter Preferences</h1>

      <input
        type="email"
        placeholder="Enter your email"
        className="border p-3 rounded-lg w-80 mb-6"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      {email && <Preferences email={email} />}
    </div>
  );
}*/ 