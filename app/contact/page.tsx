'use client';

import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';
import { MapDisplay } from '@/components/MapDisplay/MapDisplay';

export default function Contact() {
  return (
    <div className="bg-[#0A1A27] pt-40 text-white">
      <div className="relative w-full h-96 mb-12">
        <h1 className="absolute inset-0 flex items-center justify-center text-5xl font-bold bg-black">
          We would love to hear from you!
        </h1>
      </div>
      <ContactInfo />
      <div className="">
        <ContactForm />
        <div className="">
          <MapDisplay />
        </div>
      </div>
    </div>
  );
}
