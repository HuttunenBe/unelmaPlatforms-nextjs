'use client';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import NewsletterForm from '@/components/Newsletter/NewsletterForm/NewsletterForm';
import SocialmediaLinks from '@/components/Common/SocialmediaLinks/SocialmediaLinks';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';
/*import { MapProvider } from '@/providers/mapProvider';
import { MapWrapper} from '@/components/Map/map';*/
import { MapDisplay } from '@/components/MapDisplay/MapDisplay';
import Image from 'next/image';

export default function Contact() {
  return (
    <div className="pt-[140px] md:pt-40 min-h-screen bg-[#0A1A27]">
 
      <h2 className="text-4xl text-center m-8 mt-20 text-white">
        We would like to hear from you!
      </h2>
      <ContactInfo />
      <ContactForm />
      <MapDisplay />
    </div>
  );
}
