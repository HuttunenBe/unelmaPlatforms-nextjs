'use client';

import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';

const WebMobileDevelopmentPage = () => {
  const router = useRouter();
  const t = useTranslations('ServiceWebMobile'); 

  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">
      <div
        className="w-[500px] h-80 bg-violet-200 mb-10 
            flex flex-col items-center justify-center mx-auto"
      >
        <h2 className="text-xl text-blue-800 font-semibold">
          {t('imagePlaceholder')}
        </h2>
      </div>

      <h1 className="text-4xl font-bold">
        {t('title')}
      </h1>

      <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">
        {t('body')}
      </p>

      <p className="mb-8 text-center">
        {t('ctaLine')}
      </p>

      <button
        onClick={() => router.back()}
        className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
      >
        {t('backToServices')}
      </button>

      <ContactForm />
    </main>
  );
};

export default WebMobileDevelopmentPage;
