'use client';
import { useState } from 'react';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../Common/SweetAlert/SweetAlert';
import LoadingSpinner from '../Common/LoadingSpinner/LoadingSpinner';
import { NewsletterFormValues } from '@/types/contact.types';
import { UnsubscribeValidation } from './UnsubsribeValidation';

export default function Unsubscribe() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formValues: NewsletterFormValues = Object.fromEntries(
      new FormData(form).entries(),
    ) as unknown as NewsletterFormValues;

    formValues.email = (formValues.email || '').trim().toLowerCase();

    if (!UnsubscribeValidation(formValues)) return;

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/unsubscribe', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formValues.email }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error('Failed to unsubscribe');

      showSuccessMessage('Thank you. Unsubscribed succesfully!');
      form.reset();
    } catch (error: any) {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div>
        <h2>We’re sorry to see you go</h2>
        <p>Enter your email below to unsubscribe from our mailing list.</p>

        <form onSubmit={onSubmit} aria-busy={loading} noValidate>
          <label htmlFor="unsubscribeEmail">Email</label>
          <input
            type="email"
            name="email"
            id="unsubscribeEmail"
            placeholder="Enter your email"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? (
              <LoadingSpinner size="small" color="#ff4d4f" />
            ) : (
              'Unsubscribe'
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
