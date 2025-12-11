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
import { ErrorMessage } from '@/types/contact.types';
// import Swal from 'sweetalert2';
import { useTranslations } from 'next-intl';

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorMessage>(null);

  const [formValues, setFormValues] = useState<NewsletterFormValues>({
    name: '',
    email: '',
    source: '',
  });

  const t = useTranslations('Newsletter');
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    /*const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if ((formEntries['unelma'] || '').toString().trim()) return;
*/
    const cleanedNewsletterValues = {
      name: (formValues.name || '').trim(),
      email: (formValues.email || '').trim().toLowerCase(),
      source: (formValues.source || '').trim() || null,
      unelma: '',
      timeStamp: Date.now().toString(),
      //timeStamp: formEntries['timeStamp']?.toString() || '',
      /*preferences: (formValues.preferences ?? []).length
        ? formValues.preferences
        : ['All'],*/
    };

    const errorMessage = validateNewsletter(cleanedNewsletterValues);
    if (errorMessage) {
      setError(errorMessage);
      showErrorMessage(errorMessage);
      return;
    }

    /*  const { value: selected } = await Swal.fire({
      title: 'Choose your newsletter topics',
      html: `
    <div class="flex flex-col gap-4 text-left text-gray-800">
      <label class="flex items-center gap-2 p-2 rounded hover:bg-gray-100 cursor-pointer">
        <input type="checkbox" value="All" class="sw-pref" /> 
        <span> All Unelma News</span>
      </label>
      <label class="flex items-center gap-2 p-2 rounded hover:bg-gray-100 cursor-pointer">
        <input type="checkbox" value="AI" class="sw-pref" /> 
        <span>Artificial Intelligence</span>
      </label>
      <label class="flex items-center gap-2 p-2 rounded hover:bg-gray-100 cursor-pointer">
        <input type="checkbox" value="Web dev" class="sw-pref" /> 
        <span> Web Development</span>
      </label>
      <label class="flex items-center gap-2 p-2 rounded hover:bg-gray-100 cursor-pointer">
        <input type="checkbox" value="Careers" class="sw-pref" /> 
        <span>Career Opportunities</span>
      </label>
      <label class="flex items-center gap-2 p-2 rounded hover:bg-gray-100 cursor-pointer">
        <input type="checkbox" value="Blogs" class="sw-pref" /> 
        <span> Blogs & Insights</span>
      </label>
    </div>
  `,
      showCancelButton: true,
      confirmButtonText: 'Save Preferences',
      focusConfirm: false,
      width: '400px',
      customClass: {
        popup: 'rounded-xl shadow-xl',
      },
      preConfirm: () => {
        return Array.from(
          Swal.getPopup()?.querySelectorAll<HTMLInputElement>(
            '.sw-pref:checked',
          ) || [],
        ).map(checkbox => checkbox.value);
      },
    });

    if (!selected) return;

    cleanedNewsletterValues.preferences = selected;*/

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
        showErrorMessage(data.error || 'Something went wrong.');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 700));

      showSuccessMessage(data.message || 'Subscribed successfully!');

      //setError(null); //is this needed?
      setFormValues({ email: '', name: '', source: '' });
    } catch {
      //setError('sSomething went wrong. Try again!');
      showErrorMessage('Something went wrong. Try again!');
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
          <div className="flex flex-col items-center text-center md:items-start md:text-left px-6 py-8 md:px-10 md:py-10">
            <p className="text-lg text-white mb-5">{t('introSmall')}</p>

            <h2 className="text-3xl font-bold text-white mb-6">
              {t('introHeading')}
            </h2>

            {error && <p className="text-red-300 text-sm">{error}</p>}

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
                  onChange={e =>
                    setFormValues({
                      ...formValues,
                      name: e.target.value,
                    })
                  }
                  className="w-full p-3 md:p-4 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm"
                />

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
                  onChange={e =>
                    setFormValues({
                      ...formValues,
                      email: e.target.value,
                    })
                  }
                  className="w-full p-3 md:p-4 border bg-white border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm"
                  required
                />

                {error && <p className="text-red-300 text-sm">{error}</p>}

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
                  onChange={e =>
                    setFormValues({
                      ...formValues,
                      source: e.target.value,
                    })
                  }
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

                <div className="flex flex-col items-center mt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="py-2 px-5 mt-2 mb-4 bg-primary hover:bg-[#265f7c] text-white font-bold rounded-md text-sm cursor-pointer"
                  >
                    {loading ? (
                      <LoadingSpinner size="small" color="#ab1ff1ff" />
                    ) : (
                      t('submit')
                    )}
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

          <div className="relative h-full min-h-80 md:min-h-[420px]">
            <Image
              src="/newscard/woman.jpg"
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
