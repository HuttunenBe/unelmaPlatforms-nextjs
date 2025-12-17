'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';
import { MapDisplay } from '@/components/MapDisplay/MapDisplay';

import { LOCATIONS, LocationKey } from '@/components/ContactPage/locations';

export default function Contact() {
  const t = useTranslations('Contact');
  const [selectedLocation, setSelectedLocation] =
    useState<LocationKey>('Estonia');

  return (
    <div>
      <ContactInfo
        title={t('contactTitle')}
        description={t('contactDescription')}
        location={LOCATIONS[selectedLocation]}
      />

      <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-x-hidden py-10">
        <MapDisplay
          selectedLocation={selectedLocation}
          onChangeLocation={setSelectedLocation}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6" id="contact-form">
        <div className="flex flex-col">
          <h2 className="text-center text-3xl font-semibold text-gray-800 mb-10 mt-2">
            {t('keepInTouch')}
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
