import NewsletterForm from '@/components/Newsletter/NewsletterForm/NewsletterForm';

export default function NewsletterSection() {
  return (
    <section
      id="newsletter-signup"
      className="w-full  bg-blue-100 flex items-center justify-center mt-20 mb-20"
    >
      <div className="w-full max-w-6xl px-10 mb-20">
        <NewsletterForm />
      </div>
    </section>
  );
}
