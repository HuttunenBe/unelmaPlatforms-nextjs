'use client';
import { useState } from 'react';
import Image from 'next/image';
import { showSuccessMessage, showErrorMessage } from '../SweetAlert/SweetAlert';
import { NewsletterFormValues } from '@/types/contact.types';
import { NewsLetterValidation } from '../NewsLetterValidation/NewsLetterValidation';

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

    if (!NewsLetterValidation(formValues)) return;

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! Status: ${response.status}`,
        );
      }

      await response.json();
      await new Promise(resolve => setTimeout(resolve, 1000));

      showSuccessMessage('Thank you!');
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
          <option value="choose2">Op1</option>
          <option value="choose3">Op2</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Send message'}
        </button>
      </form>
    </div>
  );
}
