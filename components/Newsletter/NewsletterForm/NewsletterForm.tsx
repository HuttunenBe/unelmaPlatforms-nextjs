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

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formValues: NewsletterFormValues = Object.fromEntries(
      new FormData(form).entries(),
    ) as unknown as NewsletterFormValues;

    formValues.name = (formValues.name || '').trim();
    formValues.email = (formValues.email || '').trim().toLowerCase();
    formValues.source = (formValues.source || '').trim();

    //if (!NewsLetterValidation(formValues)) return;
    const error = validateNewsletter(formValues);
    if (error) {
      showErrorMessage(error);
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(data.error || 'Something went wrong.');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 700));

      showSuccessMessage(data.message || 'Subscribed successfully!');
      form.reset();
    } catch (error) {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-gray-100 mt-20 mb-20">
      <div className="w-full max-w-6xl mx-auto px-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-center text-center md:text-left">
          <p className="text-lg text-gray-600 mb-5">Let&apos;s fill it down</p>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            First off, what are your name and email?
          </h2>

          <form
            onSubmit={onSubmit}
            aria-busy={loading}
            noValidate
            className="w-full flex flex-col gap-4"
          >
            <label htmlFor="newsletterName">Full Name</label>
            <input
              type="text"
              name="name"
              id="newsletterName"
              placeholder="John Wick"
              className="w-full p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              required
            />

            <label htmlFor="newsletterEmail">Email</label>
            <input
              type="email"
              name="email"
              id="newsletterEmail"
              placeholder="me@email.com"
              className="w-full p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              required
            />

            <label htmlFor="newsletterSource">
              Where did you hear from us?
              <span className="text-gray-400 text-sm ml-1">(optional)</span>
            </label>
            <select
              name="source"
              id="newsletterSource"
              className="w-full p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 "
            >
              <option value="">Please choose an option</option>
              <option value="Social media">Social media</option>
              <option value="Friend">Friend</option>
            </select>

            <div className="flex flex-col items-center mt-4">
              <button
                type="submit"
                disabled={loading}
                className="p-4 mt-3 bg-blue-600 text-white font-bold rounded-md"
              >
                {loading ? (
                  <LoadingSpinner size="small" color="#ab1ff1ff" />
                ) : (
                  'Send Message'
                )}
              </button>

              <Image
                src="/unelma.png"
                alt="Unelma Platforms Logo"
                width={40}
                height={40}
                className="flex flex-col items-center mt-4"
              ></Image>
            </div>
          </form>
        </div>
        <div className="relative">
          <Image
            src="/frontpageNewsletter.jpg"
            alt="Woman"
            width={800}
            height={800}
          />
          <div className="absolute inset-0 bg-black/55"></div>
          <div className="absolute inset-0 flex items-end">
            <p className="text-white text-s p-6">
              &quot; Every project we create is built on trust, innovation and
              love for our clients. In cloud computing and cybersecurity,
              we&apos;re not just solving problems &mdash; we&apos;re making the
              world better! &quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
