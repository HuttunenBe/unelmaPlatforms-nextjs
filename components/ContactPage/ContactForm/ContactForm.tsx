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
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now().toString());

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
        unelma: honeypot,
        timeStamp: formLoadedAt,
      };

      const errorKeys = validateContact(cleanedContactValues);
      if (errorKeys) {
        const translatedErrors: Partial<ContactFormValues> = {};

        (Object.keys(errorKeys) as (keyof ContactFormValues)[]).forEach(
          field => {
            const key = errorKeys[field];
            if (typeof key === 'string') {
              translatedErrors[field] = t(key);
            }
          },
        );

        setError(translatedErrors);
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedContactValues),
      });

      if (response.status === 204) {
        recaptchaRef.current?.reset();
        setCaptchaToken(null);
        showErrorMessage(tAlerts('errorTitle'), t('errorTryAgain'));
        return;
      }

      await response.json();

      if (!response.ok) {
        recaptchaRef.current?.reset();
        showErrorMessage(tAlerts('errorTitle'), t('errorGeneric'));
        return;
      }

      showSuccessMessage(tAlerts('successTitle'), t('success'));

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
    <section className="pt-2 p-4 md:px-0">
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
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-9999px',
                width: 1,
                height: 1,
                overflow: 'hidden',
              }}
            >
              <label htmlFor="contactWebsite">Leave this field empty</label>
              <input
                type="text"
                name="unelma"
                id="contactWebsite"
                value={honeypot}
                onChange={e => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 text-sm md:text-base">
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
                      mt-1 md:mt-2 w-full p-2 md:p-3
                      border border-white-shade-30 rounded-md
                      text-white-shade-90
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
                  <label htmlFor="contactEmail" className="text-white-shade-90">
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
                    className="mt-1 md:mt-2 w-full p-2 md:p-3
                      border border-white-shade-30 rounded-md
                      text-white-shade-90
                      focus:ring-2 focus:ring-primary focus:border-primary
                      transition"
                  />
                  {error && (
                    <p className="text-red-300 text-sm">{error.email}</p>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="contactPhone" className="text-white-shade-90">
                    {t('labelPhone')}{' '}
                    <span className="text-white-shade-40 text-sm">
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
                      className="w-full border border-white-shade-30 p-3 text-white-shade-70 rounded-md"
                    />{' '}
                    {error && (
                      <p className="text-red-300 text-sm">{error.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contactMessage"
                    className="text-white-shade-90"
                  >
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
                    className="border border-white-shade-30 p-3 text-white-shade-70 rounded-md w-full mt-2"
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
                  className="
    inline-flex items-center justify-between
    min-w-[120px]
    py-3 md:py-4 px-2 md:px-5
    bg-primary text-white
    rounded-md
    shadow-[0_4px_12px_rgba(0,0,0,0.1)]
    box-border
    text-sm md:text-base font-semibold tracking-[1.2px]
    overflow-hidden cursor-pointer
    hover:opacity-95
    disabled:opacity-60 disabled:cursor-not-allowed
  "
                >
                  <i
                    aria-hidden="true"
                    className="ripple inline-block rounded-full"
                    style={{ width: 0, height: 0 }}
                  />

                  <span className="px-3">
                    {loading ? (
                      <LoadingSpinner size="medium" color="white" />
                    ) : (
                      t('submit')
                    )}
                  </span>

                  <i
                    aria-hidden="true"
                    className="ripple inline-block rounded-full"
                    style={{ width: 0, height: 0 }}
                  />
                </button>
              </div>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
