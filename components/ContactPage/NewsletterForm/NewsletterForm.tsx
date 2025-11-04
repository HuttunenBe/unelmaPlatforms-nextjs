'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { NewsletterFormValues } from '@/types/contact.types';
import { NewsLetterValidation } from '../NewsLetterValidation/NewsLetterValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formValues: NewsletterFormValues = Object.fromEntries(
      new FormData(form).entries()
    ) as unknown as NewsletterFormValues;

    formValues.name = (formValues.name || '').trim();
    formValues.email = (formValues.email || '').trim().toLowerCase();
    formValues.source = (formValues.source || '').trim();

    if (!NewsLetterValidation(formValues)) return;

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      });

      const data = await response.json();
      if (!response.ok) throw new Error('Failed to subscribe');

      showSuccessMessage('Subsribed succesfully!');
      form.reset();
    } catch (error: any) {
      showErrorMessage('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Subscribe to our Newsletter</h2>
      <Image
        src="/spacefrog.png"
        alt="Unelma Platforms Logo"
        width={50}
        height={50}
      />
      <p>This is text paragraph</p>

      <form onSubmit={onSubmit} aria-busy={loading} noValidate>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" placeholder="Name" required></input>
        <label htmlFor="name">Email</label>
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          required
        />
        <label htmlFor="source">How did you find us?</label>
        <select name="source">
          <option value="">Choose one</option>
          <option value="Social media">Social media</option>
          <option value="Friend">Friend</option>
        </select>

        <button type="submit" disabled={loading}>
          {' '}
          {loading ? (
            <LoadingSpinner size="small" color="#ab1ff1ff" />
          ) : (
            'Send Message'
          )}
        </button>
      </form>
    </div>
  );
}
