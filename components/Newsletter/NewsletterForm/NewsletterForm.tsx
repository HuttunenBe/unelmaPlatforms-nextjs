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
//import { ErrorMessage } from '@/types/contact.types';
// import Swal from 'sweetalert2';
import { useTranslations } from 'next-intl';

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Partial<NewsletterFormValues>>({});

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
      unelma: '',
      timeStamp: Date.now().toString(),
    };

    const errorMessage = validateNewsletter(cleanedNewsletterValues);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedNewsletterValues),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(tAlerts('errorTitle'), t('errorGeneric'));
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 700));

      showSuccessMessage(tAlerts('successTitle'), t('success'));

      setFormValues({ email: '', name: '', source: '' });
    } catch {
      showErrorMessage(tAlerts('errorTitle'), t('errorTryAgain'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white py-20">
      <h3 className="text-black text-3xl md:text-4xl font-normal text-center mb-16">
        {t('sectionTitle')}
      </h3>
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 bg-[#0e2839] rounded-xl overflow-hidden shadow-lg">
          <div className="order-2 md:order-1 flex flex-col items-center text-center md:items-start md:text-left px-6 py-8 md:px-10 md:py-10">
            <p className="text-lg text-white mb-5">{t('introSmall')}</p>

            <h2 className="text-3xl font-bold text-white mb-6">
              {t('introHeading')}
            </h2>

            <form
              onSubmit={onSubmit}
              aria-busy={loading}
              noValidate
              className="w-full flex flex-col gap-4"
            >
              <fieldset disabled={loading} className="flex flex-col gap-4">
                {/* Honeypot */}
                <input
                  type="hidden"
                  name="unelma"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* 
                <input
                  type="hidden"
                  name="timeStamp"
                  value={Date.now()}
                  autoComplete="off"
                  tabIndex={-1}
                />
                */}

                <label htmlFor="newsletterName" className="text-white text-sm">
                  {t('labelName')}{' '}
                  <span className="text-gray-400 text-sm">
                    {t('optionalLabel')}
                  </span>
                </label>

                <input
                  type="text"
                  name="name"
                  id="newsletterName"
                  placeholder={t('placeholderName')}
                  value={formValues.name}
                  // autoComplete="off" do we want this?
                  onChange={e => {
                    setFormValues({ ...formValues, name: e.target.value });
                    setError(prev => ({ ...prev, name: undefined }));
                  }}
                  className="w-full p-3 md:p-4 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm"
                />

                {error.name && (
                  <p className="text-red-300 text-sm">{t(error.name)}</p>
                )}

                <label htmlFor="newsletterEmail" className="text-white text-sm">
                  {t('labelEmail')}
                </label>
                <input
                  type="email"
                  name="email"
                  id="newsletterEmail"
                  placeholder={t('placeholderEmail')}
                  value={formValues.email}
                  // autoComplete="off" ??
                  onChange={e => {
                    setFormValues({ ...formValues, email: e.target.value });
                    setError(prev => ({ ...prev, email: undefined })); // clear email error
                  }}
                  className="w-full p-3 md:p-4 border bg-white border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm"
                  required
                />

                {error.email && (
                  <p className="text-red-300 text-sm">{t(error.email)}</p>
                )}

                <label
                  htmlFor="newsletterSource"
                  className="text-white text-sm"
                >
                  {t('labelSource')}{' '}
                  <span className="text-gray-400 text-sm">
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
                  className="w-full p-3 md:p-4 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm"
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
                  <p className="text-red-300 text-sm">{t(error.source)}</p>
                )}

                <div className="flex flex-col items-center mt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="py-2 px-5 mt-2 mb-4 bg-primary hover:bg-[#265f7c] text-white font-bold rounded-md text-sm cursor-pointer"
                  >
                    {loading ? <LoadingSpinner size="small" color="white" /> : t('submit')}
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
              <p className="text-white text-xs md:text-sm p-6 mb-6">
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
