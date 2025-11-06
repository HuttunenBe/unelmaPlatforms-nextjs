import NewsletterForm from '@/components/Newsletter/NewsletterForm/NewsletterForm';

export default function NewsletterSection() {
    return (
     
      <section id="newsletter-signup" className="w-full bg-gray-100 flex flex-col items-center py-16">
        
        <div>
  
          <NewsletterForm />
          
        </div>
      </section>
    );
  }