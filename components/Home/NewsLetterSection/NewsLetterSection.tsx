import NewsletterForm from '@/components/Newsletter/NewsletterForm/NewsletterForm';

export default function NewsletterSection() {
  return (
    <section
      id="newsletter-signup"
      className="w-full flex items-center justify-center justify-center py-10 md:py-20"
    >
      <div className="w-full max-w-6xl pb-20">
        <NewsletterForm />
      </div>
    </section>
  );
}
