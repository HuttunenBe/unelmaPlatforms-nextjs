'use client';
import { useState, useRef } from 'react';
import { ContactFormValues } from '@/types/contact.types';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { validateContact } from '../../../lib/contactValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/types/contact.types';
import CountryCodeDropdown from './CountryCodeDropdown';
import ReCAPTCHA from 'react-google-recaptcha';
import { useTranslations } from 'next-intl';
//import { sendContactConfirmation } from '@/lib/email/sendContactConfirmation';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [phoneCode, setPhoneCode] = useState('+358');
  const [error, setError] = useState<Partial<ContactFormValues>>({});
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const t = useTranslations('ContactForm');
  const tAlerts = useTranslations('Alerts');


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
    
    setLoading(true);
    setError({});

    
    

    try {
      if (
      formValues.name.trim() &&
      formValues.email.trim() &&
      formValues.message.trim() &&
      !captchaToken
    ) {
      setError({ captchaToken: t('validation.captchaRequired') });
      return;
    }
    

    const cleanedContactValues = {
      name: (formValues.name || '').trim(),
      email: (formValues.email || '').trim().toLowerCase(),
      phone: formValues.phone
        ? phoneCode + formValues.phone.trim().replace(/\D/g, '')
        : null,
      message: (formValues.message || '').trim(),
      captchaToken: captchaToken,

      unelma: '',
      timeStamp: Date.now().toString(),
      //timeStamp: formEntries['timeStamp']?.toString() || '',
    };

    const errorKeys = validateContact(cleanedContactValues);
    if (errorKeys) {
      const translatedErrors: Partial<ContactFormValues> = {};
    
      (Object.keys(errorKeys) as (keyof ContactFormValues)[]).forEach(field => {
        const key = errorKeys[field];
        if (typeof key === 'string') {
          translatedErrors[field] = t(key);
        }
      });
    
      setError(translatedErrors);
      return;
    }
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedContactValues),
      });

      const data = await response.json();

      if (!response.ok) {
        recaptchaRef.current?.reset();
        showErrorMessage(tAlerts('errorTitle'), data.error || t('errorGeneric'));
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 700));

      showSuccessMessage(tAlerts('successTitle'), data.message || t('success'));


      setFormValues({ name: '', email: '', phone: '', message: '' });
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    } catch {
      showErrorMessage(tAlerts('errorTitle'), t('errorTryAgain'));

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="pt-2">
      <div className="max-w-3xl mx-auto">
        <form
          onSubmit={onSubmit}
          aria-busy={loading}
          noValidate
          className="
            border border-gray-200 
            rounded-2xl shadow-sm 
            p-8 sm:p-10 
            space-y-6
            mb-10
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
              {/* LEFT COLUMN */}
              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="contactName" className="text-gray-900">
                    {t('labelName')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder={t('placeholderName')}
                    id="contactName"
                    value={formValues.name}
                    // autoComplete="off" ??
                    onChange={e => {
                      setFormValues({ ...formValues, name: e.target.value });
                      setError(prev => ({ ...prev, name: undefined }));
                    }}
                    className="
                      mt-2 w-full p-3
                      border border-gray-300 rounded-xl
                      text-gray-900
                      focus:ring-2 focus:ring-primary focus:border-primary
                      transition
                    "
                    required
                  />{' '}
                  {error && (
                    <p className="text-red-300 text-sm">{error.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactEmail"
                    className="text-gray-800 font-medium"
                  >
                    {t('labelEmail')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder={t('placeholderEmail')}
                    id="contactEmail"
                    value={formValues.email}
                    required
                    // autoComplete="off" ??
                    onChange={e => {
                      setFormValues({ ...formValues, email: e.target.value });
                      setError(prev => ({ ...prev, email: undefined }));
                    }}
                    className="border border-gray-300 p-3 text-gray-700 rounded-md w-full mt-2"
                  />
                  {error && (
                    <p className="text-red-300 text-sm">{error.email}</p>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="contactPhone" className="text-gray-900">
                    {t('labelPhone')}{' '}
                    <span className="text-gray-400 text-sm">
                      {t('optional')}
                    </span>
                  </label>
                  <div className="flex gap-2 w-full mt-2">
                    <div className="w-1/3 sm:w-1/2">
                      <CountryCodeDropdown onCodeChange={handleCodeChange} />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t('placeholderPhone')}
                      value={formValues.phone || ''}
                      // autoComplete="off" ??
                      onChange={e => {
                        setFormValues({ ...formValues, phone: e.target.value });
                        setError(prev => ({ ...prev, phone: undefined }));
                      }}
                      id="contactPhone"
                      className="w-full border border-gray-300 p-3 text-gray-700 rounded-md"
                    />{' '}
                    {error && (
                      <p className="text-red-300 text-sm">{error.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contactMessage" className="text-gray-900">
                    {t('labelMessage')}
                  </label>
                  <textarea
                    name="message"
                    placeholder={t('placeholderMessage')}
                    value={formValues.message}
                    onChange={e => {
                      setFormValues({ ...formValues, message: e.target.value });
                      setError(prev => ({ ...prev, message: undefined }));
                    }}
                    id="contactMessage"
                    className="border border-gray-300 p-3 text-gray-700 rounded-md w-full mt-2"
                    required
                  />{' '}
                  {error && (
                    <p className="text-red-300 text-sm">{error.message}</p>
                  )}
                </div>
              </div>

              {/* CAPTCHA */}
              {formValues.name && formValues.email && formValues.message && (
                <div className="w-full flex flex-col items-center mt-4 lg:col-span-2">
                  <ReCAPTCHA
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
                    ref={recaptchaRef}
                    onChange={token => {
                      setCaptchaToken(token);
                      setError(prev => ({ ...prev, captchaToken: undefined }));
                    }}
                  />
                  {error.captchaToken && (
                    <p className="text-red-500 text-sm mt-1">
                      {error.captchaToken}
                    </p>
                  )}
                </div>
              )}

              {/* BUTTON */}
              <div className="lg:col-span-2 flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-md bg-primary hover:bg-[#1d6184] text-white p-4 font-bold cursor-pointer"
                >
                  {loading ? (
                    <LoadingSpinner size="medium" color="white" />
                  ) : (
                    t('submit')
                  )}
                </button>
              </div>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}