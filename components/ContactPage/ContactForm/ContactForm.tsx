'use client';
import { useState } from 'react';
import { ContactFormValues } from '@/types/contact.types';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { ContactValidation } from '../ContactValidation/ContactValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';
import CountryCodeDropdown from './CountryCodeDropdown';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [phoneCode, setPhoneCode] = useState('+358');
  
  const handleCodeChange = (code: string) => {
    setPhoneCode(code);
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const formValues: ContactFormValues = Object.fromEntries(
      new FormData(form).entries(),
    ) as unknown as ContactFormValues;

    const rawPhoneNumber = (formData.get('phoneNumberInput') as string || '').trim();

    formValues.name = (formValues.name || '').trim();
    formValues.email = (formValues.email || '').trim().toLowerCase();
    formValues.phone = rawPhoneNumber ? phoneCode + rawPhoneNumber : '';
    formValues.message = (formValues.message || '').trim();

    if (!ContactValidation(formValues)) return;

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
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

      showSuccessMessage(data.message);
      form.reset();
    } catch (error) {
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
    <div className="max-w-md mx-auto m-8">
      <h2 className="text-center text-3xl mb-10">Keep In Touch</h2>

      <form
        onSubmit={onSubmit}
        aria-busy={loading}
        noValidate
        className="flex flex-col rounded-md bg-blue-100 p-11 gap-4"
      >
        <label htmlFor="contactName">Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          id="contactName"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
        />
        <label htmlFor="contactEmail">Your Email</label>
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          id="contactEmail"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
          required
        />
        <label htmlFor="contactPhone">
          Phone Number{' '}
          <span className="text-gray-400 text-sm ml-2">(optional)</span>
        </label>

        <div className="flex">
          
          <div className="w-2/5 sm:w-1/3 shrink-0">
            <CountryCodeDropdown onCodeChange={handleCodeChange} />
          </div>

          <input
            type="tel"
            name="phoneNumberInput" 
            placeholder="555-1234"
            id="phoneNumberInput"
            className="block w-full flex-1 rounded-none rounded-r-md border border-gray-300 p-3 text-gray-700 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <label htmlFor="contactMessage">Message</label>
        <textarea
          name="message"
          placeholder="How can we help?"
          id="contactMessage"
          className="border border-gray-300 p-3 text-gray-700 rounded-md"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-blue-600 text-white p-4"
        >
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
