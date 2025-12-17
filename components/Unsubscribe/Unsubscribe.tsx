'use client';

import { useState } from 'react';
import Swal from 'sweetalert2';
import { useTranslations } from 'next-intl';

import {
  showSuccessMessage,
  showErrorMessage,
} from '../Common/SweetAlert/SweetAlert';

import LoadingSpinner from '../Common/LoadingSpinner/LoadingSpinner';
import { NewsletterFormValues } from '@/types/contact.types';
import { validateUnSubscribe } from '@/lib/unsubscribeValidation';
import { ErrorMessage } from '@/types/contact.types';

export default function Unsubscribe() {
  const t = useTranslations('Unsubscribe');
  const tAlerts = useTranslations('Alerts');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorMessage>(null);
  const [formValues, setFormValues] = useState<NewsletterFormValues>({
    email: '',
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    const cleanedEmail = {
      email: formValues.email.trim().toLowerCase(),
      unelma: '',
      timeStamp: Date.now().toString(),
    };

    const errorKey = validateUnSubscribe(cleanedEmail);
    if (errorKey) {
      setError(t(errorKey));
      return;
    }

    const { isConfirmed } = await Swal.fire({
      title: t('confirmTitle'),
      html: t('confirmText'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: t('confirmButton'),
      cancelButtonText: t('cancelButton'),
    });

    if (!isConfirmed) return;

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedEmail),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(
          tAlerts('errorTitle'),
          data.error || t('unsubscribeFailed'),
        );
        return;
      }

      showSuccessMessage(
        tAlerts('successTitle'),
        data.message || t('unsubscribeSuccess'),
      );

      setError(null);
      setFormValues({ email: '' });
    } catch {
      setError(t('genericError'));
      showErrorMessage(tAlerts('errorTitle'), t('genericError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white py-28 border-t border-gray-200">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex flex-col  bg-white rounded-3xl gap-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)] border border-gray-200 p-10 sm:p-12">
          <div className="flex flex-col text-center gap-4 ">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 leading-tight">
              {t('title')}
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
          <form
            onSubmit={onSubmit}
            aria-busy={loading}
            noValidate
            className="flex flex-col gap-6"
          >
            <fieldset disabled={loading} className="flex flex-col gap-5">
              <input
                type="hidden"
                name="unelma"
                autoComplete="off"
                tabIndex={-1}
              />

              <input
                type="email"
                id="unsubscribeEmail"
                name="email"
                placeholder={t('emailPlaceholder')}
                value={formValues.email}
                onChange={e => {
                  setFormValues({ ...formValues, email: e.target.value });
                  setError(null);
                }}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] disabled:opacity-60"
              >
                {t('submit')} →
              </button>

              {error && (
                <p className="text-s text-red-600 text-center">{error}</p>
              )}
            </fieldset>
          </form>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-50">
          <LoadingSpinner size="large" />
        </div>
      )}
    </section>
  );
}
