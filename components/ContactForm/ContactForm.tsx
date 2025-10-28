'use client';
import { useState } from 'react';
import { FormValues } from '@/types/contact.types';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formValues: FormValues = Object.fromEntries(
      new FormData(form).entries(),
    ) as unknown as FormValues;

    formValues.email = (formValues.email || '').toLowerCase();
    formValues.name = formValues.name || '';
    formValues.phone = formValues.phone || '';
    formValues.message = formValues.message || '';

    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      setErrorMessage('Please enter a valid email address.');
      setLoading(false);
      return;
    }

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

      setSuccessMessage('Thank you for contacting us!');
      form.reset();
    } catch (error: any) {
      setErrorMessage(error.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Keep In Touch</h2>
      <form onSubmit={onSubmit} aria-busy={loading}>
        <label htmlFor="name">Your Name</label>
        <input type="text" name="name" placeholder="Name" required />

        <label htmlFor="email">Your Email</label>
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          required
        />

        <label htmlFor="phone">Phone</label>
        <input type="tel" name="phone" placeholder="+1234567890" />

        <label htmlFor="message">Message</label>
        <textarea name="message" placeholder="How can we help?" />

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Send message'}
        </button>
      </form>

      {successMessage && <p>{successMessage}</p>}
      {errorMessage && <p>{errorMessage}</p>}
    </div>
  );
}
