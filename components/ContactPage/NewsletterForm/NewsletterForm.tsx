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

      showSuccessMessage('Thank you. Subscribed succesfully!');
      form.reset();
    } catch (error: any) {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section>
      <p>Let's fill it down</p>
      <h2>First off, what are your name and email?</h2>

      <form onSubmit={onSubmit} aria-busy={loading} noValidate>
        <label htmlFor="newsletterName">Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="John Wick"
          id="newsletterName"
          required
        ></input>
        <label htmlFor="newsletterEmail">Email</label>
        <input
          type="email"
          name="email"
          id="newsletterEmail"
          placeholder="me@email.com"
          required
        />
        <label htmlFor="newsletterSource">Where did you hear from us?</label>
        <select name="source" id="newsletterSource">
          <option value="">Please choose on option</option>
          <option value="Social media">Social media</option>
          <option value="Friend">Friend</option>
        </select>
        
          <Image
        src="/unelma.png"
        alt="Unelma Platforms Logo"
        width={40}
        height={40}
      />
        <button type="submit" disabled={loading}>
          {' '}
          {loading ? (
            <LoadingSpinner size="small" color="#ab1ff1ff" />
          ) : (
            'Send Message'
          )}
        </button>
      </form>
          <Image
        src="/frontpageNewsletter.jpg"
        alt="Image woman"
        width={600}
        height={600}
      />
      <p>"Every project we creare is built on trust, innovation and love for our clients. In cloud computing and cybersecurity we're not just solving probems - we're making the world better!" - Unelma</p>
   </section> </div>
  );
}
