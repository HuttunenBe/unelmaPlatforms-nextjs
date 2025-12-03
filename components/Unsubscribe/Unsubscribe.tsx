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

    /*const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if ((formEntries['unelma'] || '').toString().trim()) return;
*/
    const cleanedEmail = {
      email: formValues.email.trim().toLowerCase(),
      unelma: '',
      //timeStamp: formEntries['timeStamp']?.toString() || '',
      timeStamp: Date.now().toString(),
    };

    const errorMessage = validateUnSubscribe(cleanedEmail);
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
        body: JSON.stringify(cleanedEmail),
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
    <section className=" bg-[#0A1A27] py-20 pt-50">
      <div className="max-w-xl w-full mx-auto bg-white rounded-xl shadow-lg p-10 flex flex-col gap-6">
        <h2 className="text-center text-3xl font-bold text-gray-800">
          We’re sorry to see you go!
        </h2>
        <p className="text-center text-gray-600">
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
            <input
              type="hidden"
              name="unelma"
              style={{ display: 'none' }}
              autoComplete="off"
              tabIndex={-1}
            ></input>
            {/* <input
              type="hidden"
              name="timeStamp"
              value={Date.now()}
              autoComplete="off"
              tabIndex={-1}
            ></input>*/}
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
              // autoComplete="off" ??
              onChange={e =>
                setFormValues({ ...formValues, email: e.target.value })
              }
              className="border border-gray-300 p-3 text-gray-700 rounded-md"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-blue-800 text-white p-4 font-bold text-m"
            >
              {' '}
              Unsubscribe
            </button>
            {error && <p className="text-red-300 text-sm">{error}</p>}
            {loading && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-51">
                <LoadingSpinner size="large" color="#ff4d4f" />
              </div>
            )}
          </fieldset>
        </form>
      </div>
    </section>
  );
}
