'use client';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import NewsletterForm from '@/components/ContactPage/NewsletterForm/NewsletterForm';
import SocialmediaLinks from '@/components/Common/SocialmediaLinks/SocialmediaLinks';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';
/*import { MapProvider } from '@/providers/mapProvider';
import { MapWrapper} from '@/components/Map/map';*/
import { MapDisplay } from '@/components/MapDisplay/MapDisplay';

export default function Contact() {
  return (
    <div>
      <p>This is contact page</p>
      <ContactInfo />
      <h2>Contact Unelma</h2>
      <ContactForm />
      <NewsletterForm />
      <MapDisplay />
    </div>
  );
}
