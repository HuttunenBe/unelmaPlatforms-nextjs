/*'use client';
import { useState } from 'react';
import LoadingSpinner from '../Common/LoadingSpinner/LoadingSpinner';
import { showSuccessMessage, showErrorMessage } from '../Common/SweetAlert/SweetAlert';

interface PreferencesProps {
  email: string;
  currentPreferences?: string[];
}

const OPTIONS = [
  { label: 'All Unelma News', value: 'All' },
  { label: 'Artificial Intelligence', value: 'AI' },
  { label: 'Web Development', value: 'Web dev' },
  { label: 'Career Opportunities', value: 'Careers' },
  { label: 'Blogs & Insights', value: 'Blogs' },
];

export default function Preferences({ email, currentPreferences = [] }: PreferencesProps) {
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string[]>(currentPreferences);
  const [error, setError] = useState<string | null>(null);

  const toggle = (value: string) => {
    setSelected(prev =>
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    );
  };

  const savePreferences = async () => {
    if (!email) {
      setError('Email is missing.');
      showErrorMessage('Email is missing.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, preferences: selected }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Update failed.');
        showErrorMessage(data.error || 'Update failed.');
        return;
      }
        
      

      showSuccessMessage('Preferences updated successfully!');
    } catch (err) {
      console.error('Error saving preferences:', err);
      setError('Something went wrong!');
      showErrorMessage('Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="pt-2">
      <div className="max-w-md mx-auto">
        <form
          onSubmit={e => {
            e.preventDefault();
            savePreferences();
          }}
          aria-busy={loading}
          noValidate
          className="border border-gray-200 rounded-2xl shadow-sm p-8 sm:p-10 space-y-6 mb-10"
        >
          <fieldset disabled={loading} className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Update Your Preferences
                      </h2>
                          <input
              type="hidden"
              name="unelma"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            {OPTIONS.map(o => (
              <label
                key={o.value}
                className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="w-5 h-5 accent-blue-600"
                  checked={selected.includes(o.value)}
                  onChange={() => toggle(o.value)}
                />
                <span className="text-gray-700">{o.label}</span>
              </label>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-primary hover:bg-[#1d6184] text-white p-4 font-bold cursor-pointer flex justify-center items-center"
            >
              {loading ? <LoadingSpinner size="small" color="#fff" /> : 'Save Preferences'}
            </button>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </fieldset>
        </form>
      </div>
    </section>
  );
}
*/ 