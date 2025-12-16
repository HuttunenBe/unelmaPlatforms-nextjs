'use client';

import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';
import { MapDisplay } from '@/components/MapDisplay/MapDisplay';
import { useTranslations } from 'next-intl';

export default function Contact() {
  const t = useTranslations('Contact');

  return (
    <div>
      <div
        className="relative h-[40vh] md:h-[55vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('/banner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#0e2839]/70" />
        <h1 className="relative flex items-center justify-center h-full text-5xl font-bold text-center text-white px-6">
          {t('heroTitle')}
        </h1>
      </div>

      <ContactInfo />

      <div className="max-w-6xl mx-auto px-4 py-16" id="contact-form">
        <div className="grid md:grid-cols-2 gap-3 items-stretch h-full">
          <div className="flex flex-col h-full">
            <h2 className="text-center text-3xl font-semibold text-gray-800 mb-10 mt-10">
              {t('keepInTouch')}
            </h2>
            <ContactForm />
          </div>
          <div className="flex flex-col h-full">
            <MapDisplay />
          </div>
        </div>
      </div>
    </div>
  );
}
