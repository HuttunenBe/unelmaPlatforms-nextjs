'use client';
import { useState } from 'react';
import { ContactFormValues } from '@/types/contact.types';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { ContactValidation } from '../ContactValidation/ContactValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formValues: ContactFormValues = Object.fromEntries(
      new FormData(form).entries()
    ) as unknown as ContactFormValues;

    formValues.email = (formValues.email || '').trim().toLowerCase();
    formValues.name = (formValues.name || '').trim();
    formValues.phone = (formValues.phone || '').trim();
    formValues.message = (formValues.message || '').trim();

    if (!ContactValidation(formValues)) return;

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
          errorData.message || `HTTP error! Status: ${response.status}`
        );
      }

      await response.json();
      await new Promise(resolve => setTimeout(resolve, 1000));

      showSuccessMessage('Thank You!');
      form.reset();
    } catch (error: any) {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  /**try {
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
  }; */

  return (
    <div>
      <h2>Keep In Touch</h2>
      <form onSubmit={onSubmit} aria-busy={loading} noValidate>
        <label htmlFor="name">Your Name</label>
        <input type="text" name="name" placeholder="Name" required />
        <label htmlFor="email">Your Email</label>
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          required
        />
        <input type="tel" name="phone" placeholder="+1234567890" />
        <label htmlFor="message">Message</label>
        <textarea name="message" placeholder="How can we help?" />
        <button type="submit" disabled={loading}>
          {' '}
          {loading ? (
            <LoadingSpinner size="small" color="#FF00FF" />
          ) : (
            'Send Message'
          )}
        </button>
      </form>
    </div>
  );
}
