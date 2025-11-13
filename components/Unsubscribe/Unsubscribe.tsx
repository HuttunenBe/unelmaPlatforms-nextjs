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
import { ErrorMessage } from '@/types/contact.types';

export default function Unsubscribe() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorMessage>(null);
  const [formValues, setFormValues] = useState<NewsletterFormValues>({
    email: '',
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    const email = formValues.email.trim().toLowerCase();

    const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if (formEntries['website']) return;

    const errorMessage = validateUnSubscribe({ email });
    if (errorMessage) {
      setError(errorMessage);
      showErrorMessage(errorMessage);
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
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(data.error || 'Unable to unsubscribe.');
        return;
      }

      showSuccessMessage(
        data.message || 'Thank you. Unsubscribed succesfully!',
      );
      setError(null);
      setFormValues({ email: '' });
    } catch {
      setError('Something went wrong. Try again!');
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
          {' '}
          <fieldset disabled={loading} className="flex flex-col gap-4">
            {' '}
            {/* disable inputs while form loading */}
            <input
              type="text"
              name="website"
              style={{ display: 'none' }}
              autoComplete="off"
              // tabIndex={-1}
            ></input>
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
              value={formValues.email}
              onChange={e =>
                setFormValues({ ...formValues, email: e.target.value })
              }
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
          </fieldset>
        </form>
        {error && <p className="text-red-500">{error}</p>}
      </div>
    </section>
  );
}
