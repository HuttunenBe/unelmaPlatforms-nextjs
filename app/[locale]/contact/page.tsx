'use client';

import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';
import { MapDisplay } from '@/components/MapDisplay/MapDisplay';

export default function Contact() {
  return (
    <div>
      <div
        className="relative h-[40vh] md:h-[55vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('/banner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#0e2839]/70"></div>
        <h1 className="relative flex items-center justify-center h-full text-5xl font-bold text-center text-white px-6">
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
