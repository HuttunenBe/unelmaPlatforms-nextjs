'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { NewsletterFormValues } from '@/types/contact.types';
import { validateNewsletter } from '@/lib/newsletterValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/types/contact.types';

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorMessage>(null);
  const [formValues, setFormValues] = useState<NewsletterFormValues>({
    name: '',
    email: '',
    source: '',
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    const cleanedNewsletterValues = {
      name: (formValues.name || '').trim(),
      email: (formValues.email || '').trim().toLowerCase(),
      source: (formValues.source || '').trim() || null,
    };

    const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if (formEntries['homepage']) return;

    const errorMessage = validateNewsletter(cleanedNewsletterValues);
    if (errorMessage) {
      setError(errorMessage);
      showErrorMessage(errorMessage);
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedNewsletterValues),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(data.error || 'Something went wrong.');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 700));

      showSuccessMessage(data.message || 'Subscribed successfully!');

      setError(null);
      setFormValues({ email: '', name: '', source: '' });
    } catch {
      setError('sSomething went wrong. Try again!');
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-20 mb-2">
      <div className="w-full max-w-6xl mx-auto px-10 grid md:grid-cols-2 gap-12 items-stretch">
        <div className="flex flex-col items-center text-center md:text-left bg-white shadow-lg rounded-2xl p-10 md:p-12 gap-6 h-full">
          <p className="text-m text-gray-400 mb-2 font-semibold self-center">
            Let&apos;s fill it down
          </p>
          <h2 className="text-3xl font-extrabold text-blue-900 mb-6 text-left">
            First off, what are your name and email?
          </h2>

          <form
            onSubmit={onSubmit}
            aria-busy={loading}
            noValidate
            className="w-full flex flex-col gap-5"
          >
            <fieldset disabled={loading} className="flex flex-col gap-4">
              <input
                type="text"
                name="homepage"
                style={{ display: 'none' }}
                autoComplete="off"
              />
              <label
                htmlFor="newsletterName"
                className="font-semibold text-blue-800"
              >
                Full Name
              </label>
              <input
                type="text"
                name="name"
                id="newsletterName"
                placeholder="John Wick"
                value={formValues.name}
                onChange={e =>
                  setFormValues({
                    ...formValues,
                    name: e.target.value,
                  })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-gray-800"
                required
              />
              <label
                htmlFor="newsletterEmail"
                className="font-semibold text-blue-800"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                id="newsletterEmail"
                placeholder="me@email.com"
                value={formValues.email}
                onChange={e =>
                  setFormValues({
                    ...formValues,
                    email: e.target.value,
                  })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-gray-800"
                required
              />
              <label
                htmlFor="newsletterSource"
                className="font-semibold text-blue-800"
              >
                Where did you hear from us?
                <span className="text-gray-400 text-xs ml-1">(optional)</span>
              </label>
              <select
                name="source"
                id="newsletterSource"
                value={formValues.source || ''}
                onChange={e =>
                  setFormValues({
                    ...formValues,
                    source: e.target.value,
                  })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-gray-800"
              >
                <option value="">Please choose an option</option>
                <option value="Social media">Social media</option>
                <option value="Friend">Friend</option>
              </select>

              <div className="flex flex-col items-center mt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition duration-300 w-full md:w-auto"
                >
                  {loading ? (
                    <LoadingSpinner size="small" color="#ffffff" />
                  ) : (
                    'Send Message'
                  )}
                </button>

                <Image
                  src="/unelma.png"
                  alt="Unelma Platforms Logo"
                  width={40}
                  height={40}
                  className="flex flex-col items-center mt-2"
                />
              </div>
            </fieldset>
          </form>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/mockupImage2.jpg"
            alt="Woman"
            width={600}
            height={600}
            className="rounded-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-blue/10 to-blue/0"></div>
          <div className="absolute inset-0 flex items-end">
            <p className="text-white text-[0.95rem] p-6 text-center mb-2 max-w-md mx-auto leading-relaxed">
              &quot; Every project we create is built on trust, innovation and
              love for our clients. In cloud computing and cybersecurity,
              we&apos;re not just solving problems &mdash; we&apos;re making the
              world better! &quot;
            </p>
            {error && <p className="text-red-500">{error}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
