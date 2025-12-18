'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function MissionSection() {
  const t = useTranslations('Mission');

  return (
    <section className="w-full bg-white flex flex-col items-center">
      <div className="w-full mx-auto max-w-screen-2xl px-4 md:px-8 lg:px-12 py-10 md:py-20">
        <h2 className="mb-12 text-center text-black text-xl md:text-3xl sm:text-4xl font-semibold">
          {t('sectionTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <div className="flex flex-col gap-4 items-start">
            <Image
              src="/mission/mission.avif"
              width={857}
              height={949}
              alt="Mission image"
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col items-center md:items-start md:pl-6 lg:pl-8">
            <h2 className="text-xl md:text-3xl text-gray-900 mb-6">
              {t('heading')}
            </h2>
            <p className="text-sm md:text-lg text-gray-700 leading-relaxed mb-4">
              {t('body')}
            </p>

            <button
              onClick={() => (window.location.href = '/about')}
              className="relative inline-flex items-center justify-center overflow-hidden
             py-2 px-4 rounded-lg
             bg-primary text-white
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
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>

              <span
                className="absolute flex items-center justify-center w-full h-full
               text-white
               transition-transform duration-300 ease-out
               transform group-hover:translate-x-full"
              >
                {t('cta')}
              </span>
              <span className="relative invisible text-sm md:text-lg">
                {t('cta')}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
