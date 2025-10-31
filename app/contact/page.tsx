'use client';
import ContactForm from '@/components/ContactForm/ContactForm';
import NewsletterForm from '@/components/NewsletterForm/NewsletterForm';
import SocialmediaLinks from '@/components/SocialmediaLinks/SocialmediaLinks';
import ContactInfo from '@/components/ContactInfo/ContactInfo';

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
