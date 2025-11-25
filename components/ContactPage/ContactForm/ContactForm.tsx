'use client';
import { useState } from 'react';
import { ContactFormValues } from '@/types/contact.types';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { validateContact } from '../../../lib/contactValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/types/contact.types';
import CountryCodeDropdown from './CountryCodeDropdown';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [phoneCode, setPhoneCode] = useState('+358');
  const [error, setError] = useState<ErrorMessage>(null);

  const handleCodeChange = (code: string) => {
    setPhoneCode(code);
  };

  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    const cleanedContactValues = {
      name: (formValues.name || '').trim(),
      email: (formValues.email || '').trim().toLowerCase(),
      phone: formValues.phone
        ? phoneCode + formValues.phone.trim().replace(/\D/g, '')
        : null,
      message: (formValues.message || '').trim(),
    };

    const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if ((formEntries['unelma'] || '').toString().trim()) return;

    const errorMessage = validateContact(cleanedContactValues);
    if (errorMessage) {
      setError(errorMessage);
      showErrorMessage(errorMessage);
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedContactValues),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(data.error || 'Something went wrong.');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 700));

      showSuccessMessage(data.message || 'Message sent succesfully!');
      setError(null); //is this needed?
      setFormValues({ name: '', email: '', phone: '', message: '' });
    } catch {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="  pt-2">
      <div className="max-w-md mx-auto ">
        <h2 className=" text-center text-3xl font-semibold text-gray-800 mb-10 mt-10">
          Keep In Touch
        </h2>
        <form
          onSubmit={onSubmit}
          aria-busy={loading}
          noValidate
          className="
         border border-gray-200 
          rounded-2xl shadow-sm 
          p-8 sm:p-10 
          space-y-6
        "
        >
          <fieldset disabled={loading} className="flex flex-col gap-4">
            <input
              type="hidden"
              name="unelma"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />
            <input
              type="hidden"
              name="ts"
              value={Date.now()}
              autoComplete="off"
              tabIndex={-1}
            ></input>

            <label htmlFor="contactName" className=" text-gray-900">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              id="contactName"
              value={formValues.name}
              // autoComplete="off" ??
              onChange={e =>
                setFormValues({
                  ...formValues,
                  name: e.target.value,
                })
              }
              className="
                mt-2 w-full p-3
                border border-gray-300 rounded-xl
                text-gray-900
                focus:ring-2 focus:ring-primary focus:border-primary
                transition
              "
            />
            <label htmlFor="contactEmail" className="text-gray-800 font-medium">
              Your Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              id="contactEmail"
              value={formValues.email}
              // autoComplete="off" ??
              onChange={e =>
                setFormValues({
                  ...formValues,
                  email: e.target.value,
                })
              }
              className="border border-gray-300 p-3 text-gray-700 rounded-md"
            />
            <label htmlFor="contactPhone" className=" text-gray-900">
              Phone Number{' '}
              <span className="text-gray-400 text-sm ">(optional)</span>
            </label>

            <div className="flex">
              <div className="w-2/5 sm:w-1/3 shrink-0">
                <CountryCodeDropdown onCodeChange={handleCodeChange} />
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="+1234567890"
                value={formValues.phone || ''}
                // autoComplete="off" ??
                onChange={e =>
                  setFormValues({
                    ...formValues,
                    phone: e.target.value,
                  })
                }
                id="contactPhone"
                className="border border-gray-300 p-3 text-gray-700 rounded-md"
              />
            </div>
            <label htmlFor="contactMessage" className=" text-gray-900">
              Message
            </label>
            <textarea
              name="message"
              placeholder="How can we help?"
              value={formValues.message}
              onChange={e =>
                setFormValues({
                  ...formValues,
                  message: e.target.value,
                })
              }
              id="contactMessage"
              className="border border-gray-300 p-3 text-gray-700 rounded-md"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-primary hover:bg-[#1d6184] text-white p-4 font-bold cursor-pointer"
            >
              {' '}
              {loading ? (
                <LoadingSpinner size="small" color="#FF00FF" />
              ) : (
                'Send Message'
              )}
            </button>
          </fieldset>
          {error && <p className="text-red-300 text-sm">{error}</p>}
        </form>
      </div>
    </section>
  );
}
