'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';
import { NewsletterFormValues } from '@/types/contact.types';
import { validateNewsletter } from '@/lib/newsletterValidation';
import LoadingSpinner from '../../Common/LoadingSpinner/LoadingSpinner';
import { useTranslations } from 'next-intl';

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Partial<NewsletterFormValues>>({});
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now().toString());

  const [formValues, setFormValues] = useState<NewsletterFormValues>({
    name: '',
    email: '',
    source: '',
  });

  const t = useTranslations('Newsletter');
  const tAlerts = useTranslations('Alerts');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError({});

    const cleanedNewsletterValues = {
      name: (formValues.name || '').trim(),
      email: (formValues.email || '').trim().toLowerCase(),
      source: (formValues.source || '').trim() || null,
      unelma: honeypot,
      timeStamp: formLoadedAt,
    };

    const errorMessage = validateNewsletter(cleanedNewsletterValues);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedNewsletterValues),
      });

      // (Optional) only parse JSON if you actually use it
      // const data = await response.json();

      if (response.status === 204) {
        showErrorMessage(tAlerts('errorTitle'), t('errorTryAgain'));
        return;
      }

      if (!response.ok) {
        showErrorMessage(tAlerts('errorTitle'), t('errorGeneric'));
        return;
      }

      showSuccessMessage(tAlerts('successTitle'), t('success'));
      setFormValues({ email: '', name: '', source: '' });
    } catch {
      showErrorMessage(tAlerts('errorTitle'), t('errorTryAgain'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full">
      <h2 className="text-black text-xl md:text-4xl font-semibold text-center mb-14 md:mb-16">
        {t('sectionTitle')}
      </h2>

      <div className="w-full max-w-5xl mx-auto px-8 md:px-4">
        <div className="grid md:grid-cols-2 bg-primary-shade-70 rounded-xl overflow-hidden shadow-lg">
          <div className="order-2 md:order-1 flex flex-col items-center md:items-start px-6 py-8 md:px-10 md:py-10">
            <h4 className="text-sm md:text-lg text-center md:text-left text-white mb-3 md:mb-5">
              {t('introSmall')}
            </h4>

            <h3 className="text-xl md:text-3xl text-center md:text-left font-semibold text-white mb-4 md:mb-6">
              {t('introHeading')}
            </h3>

            <form
              onSubmit={onSubmit}
              aria-busy={loading}
              noValidate
              className="w-full flex flex-col gap-4"
            >
                  <fieldset
                disabled={loading}
                className="flex flex-col gap-2 md:gap-4"
              >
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
                  <label htmlFor="newsletterHoneypot">Leave this field empty</label>
                  <input
                    type="text"
                    name="unelma"
                    id="newsletterHoneypot"
                    value={honeypot}
                    onChange={e => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Name */}
                <label
                  htmlFor="newsletterName"
                  className="text-white text-xs md:text-sm"
                >
                  {t('labelName')}{' '}
                  <span className="text-white-shade-40 text-xs md:text-sm">
                    {t('optionalLabel')}
                  </span>
                </label>

                <div className="relative pb-5">
                  <input
                    type="text"
                    name="name"
                    id="newsletterName"
                    placeholder={t('placeholderName')}
                    value={formValues.name}
                    onChange={e => {
                      setFormValues({ ...formValues, name: e.target.value });
                      setError(prev => ({ ...prev, name: undefined }));
                    }}
                    className="w-full p-2 md:p-4 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white-shade-80 text-xs md:text-sm"
                  />

                  {error.name && (
                    <p className="absolute left-0 -bottom-1 md:bottom-0 text-red-300 text-[10px] md:text-sm">
                      {t(String(error.name))}
                    </p>
                  )}
                </div>

                {/* Email */}
                <label
                  htmlFor="newsletterEmail"
                  className="text-white text-xs md:text-sm"
                >
                  {t('labelEmail')}
                </label>

                <div className="relative pb-5">
                  <input
                    type="email"
                    name="email"
                    id="newsletterEmail"
                    placeholder={t('placeholderEmail')}
                    value={formValues.email}
                    onChange={e => {
                      setFormValues({ ...formValues, email: e.target.value });
                      setError(prev => ({ ...prev, email: undefined }));
                    }}
                    className="w-full p-2 md:p-4 border bg-white border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white-shade-80 text-xs md:text-sm"
                    required
                  />

                  {error.email && (
                    <p className="absolute left-0 bottom-0 text-red-300 text-[10px] md:text-sm">
                      {t(String(error.email))}
                    </p>
                  )}
                </div>

                {/* Source */}
                <label
                  htmlFor="newsletterSource"
                  className="text-white text-xs md:text-sm"
                >
                  {t('labelSource')}{' '}
                  <span className="text-white-shade-40 text-sm">
                    {t('optionalLabel')}
                  </span>
                </label>

                <select
                  name="source"
                  id="newsletterSource"
                  value={formValues.source || ''}
                  onChange={e => {
                    setFormValues({ ...formValues, source: e.target.value });
                    setError(prev => ({ ...prev, source: undefined }));
                  }}
                  className="w-full p-2 md:p-4 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white-shade-80 text-xs md:text-sm"
                >
                  <option value="">{t('sourcePlaceholder')}</option>
                  <option value="google">{t('sourceGoogle')}</option>
                  <option value="linkedin">{t('sourceLinkedin')}</option>
                  <option value="facebook">{t('sourceFacebook')}</option>
                  <option value="socialmedia">{t('sourceSocialMedia')}</option>
                  <option value="friendfamily">{t('sourceFriend')}</option>
                  <option value="other">{t('sourceOther')}</option>
                </select>

                {error.source && (
                  <p className="text-red-300 text-sm">
                    {t(String(error.source))}
                  </p>
                )}

                {/* Submit */}
                <div className="flex flex-col items-center mt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      inline-flex items-center justify-between
                      min-w-[120px]
                      py-3 md:py-4 px-2 md:px-5 mt-2 mb-4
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
                      {loading ? <LoadingSpinner size="small" /> : t('submit')}
                    </span>

                    <i
                      aria-hidden="true"
                      className="ripple inline-block rounded-full"
                      style={{ width: 0, height: 0 }}
                    />
                  </button>

                  <Image
                    src="/newscard/unelma.png"
                    alt="Unelma Platforms Logo"
                    width={90}
                    height={90}
                    className="mt-2"
                  />
                </div>
              </fieldset>
            </form>
          </div>

          <div className="order-1 md:order-2 relative h-full min-h-80 md:min-h-[420px]">
            <Image
              src="/newscard/woman.avif"
              alt="Woman"
              width={800}
              height={800}
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 flex items-end">
              <p className="text-white text-xs md:text-sm p-6 md-2 md:mb-6">
                “{t('quote')}”
                <br />
                <br />- {t('signature')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

