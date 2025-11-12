'use client';
import { useState } from 'react';
import Swal from 'sweetalert2';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../Common/SweetAlert/SweetAlert';
import LoadingSpinner from '../Common/LoadingSpinner/LoadingSpinner';
import { NewsletterFormValues } from '@/types/contact.types';
import { validateUnSubscribe } from '@/lib/unsubscribeValidation';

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

    const error = validateUnSubscribe(formValues);
    if (error) {
      showErrorMessage(error);
      return;
    }
    //if (!UnsubscribeValidation(formValues)) return;

    const { isConfirmed } = await Swal.fire({
      title: 'Are you sure?',
      text: 'Press button to unsubscribe',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Confirm',
    });

    if (!isConfirmed) return;

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/unsubscribe', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formValues.email }),
      });

      const data = await response.json();
      if (!response.ok) {
        showErrorMessage(data.error || 'Unable to unsubscribe.');
        return;
      }

      showSuccessMessage(
        data.message || 'Thank you. Unsubscribed succesfully!',
      );
      form.reset();
    } catch (error) {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="max-w-md mx-auto m-8">
        <h2 className="text-center text-3xl font-bold mb-5 mt-10">
          We’re sorry to see you go
        </h2>
        <p className="text-center text-xl mb-10">
          Enter your email below to unsubscribe from our mailing list.
        </p>
        <form
          onSubmit={onSubmit}
          aria-busy={loading}
          noValidate
          className="flex flex-col rounded-md bg-blue-100 p-11 gap-4"
        >
          <label
            htmlFor="unsubscribeEmail"
            className="text-center text-xl font-bold  text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            id="unsubscribeEmail"
            placeholder="Enter your email"
            className="border border-gray-300 p-3 text-gray-700 rounded-md"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-blue-600 text-white p-4"
          >
            {' '}
            Unsubscribe
          </button>
          {loading && (
            <div>
              <LoadingSpinner size="small" color="#ff4d4f" />
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
