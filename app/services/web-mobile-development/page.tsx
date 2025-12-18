'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import Image from 'next/image';

const WebMobileDevelopmentPage = () => {
  const router = useRouter();
  const t = useTranslations('ServiceWebMobile');

  return (
    <main className="min-h-screen flex flex-col items-center pt-10 bg-gray-900 px-4 md:px-0">
      {/* IMAGE */}
      <div className="w-full max-w-5xl h-[260px] md:h-[550px] mb-8 mx-auto relative">
        <Image
          src="/services-section/web.avif"
          alt={t('imagePlaceholder')}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* TITLE */}
      <h1 className="text-xl md:text-3xl font-bold text-white-shade-90 text-center">
        {t('title')}
      </h1>

      {/* BODY */}
      <p
        className="
          mt-4 text-sm md:text-lg leading-relaxed text-center
          mb-6 md:mb-10 px-6 md:px-0
          text-white-shade-60
          max-w-3xl
        "
      >
        {t('body')}
      </p>

      {/* BACK BUTTON */}
      <button
        onClick={() => router.back()}
        className="relative inline-flex text-sm md:text-base items-center justify-center overflow-hidden
          rounded-lg bg-primary px-3 md:px-5 py-2 md:py-3 mb-8 md:mb-16 text-white
          border-2 border-transparent
          transition-colors duration-300 ease-out
          hover:border-transparent group"
      >
        <span
          className="absolute inset-0 flex items-center justify-center w-full h-full
            text-white bg-primary
            transform -translate-x-full
            transition-transform duration-300 ease-out
            group-hover:translate-x-0"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </span>

        <span
          className="absolute flex items-center justify-center w-full h-full
            text-white transition-transform duration-300 ease-out
            transform group-hover:translate-x-full"
        >
          {t('backToServices')}
        </span>

        <span className="relative invisible">{t('backToServices')}</span>
      </button>

      {/* CONTACT */}
      <h2 className="text-lg md:text-xl font-semibold text-white-shade-90 mb-4 text-center">
        {t('haveQuery')}
      </h2>

      <div className="mb-10 w-full md:w-auto">
        <ContactForm />
      </div>
    </main>
  );
};

export default WebMobileDevelopmentPage;
