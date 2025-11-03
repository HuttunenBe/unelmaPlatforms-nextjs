'use client';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import NewsletterForm from '@/components/ContactPage/NewsletterForm/NewsletterForm';
import SocialmediaLinks from '@/components/Common/SocialmediaLinks/SocialmediaLinks';
import ContactInfo from '@/components/ContactPage/ContactInfo/ContactInfo';

export default function Contact() {
  return (
    <div>
      <p>This is contact page</p>
      <ContactInfo />
      <h2>Contact Unelma</h2>
      <ContactForm />
      <NewsletterForm />
      <SocialmediaLinks style={{ height: 100 }} />
    </div>
  );
}
