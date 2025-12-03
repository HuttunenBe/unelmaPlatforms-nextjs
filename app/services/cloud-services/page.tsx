'use client';
import { useRouter } from 'next/navigation';
import Navigation from '../navigation';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';

const CloudServicesPage = () => {
  const router = useRouter();
  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">
      <Navigation />
      <div
        className="w-[500px] h-80 bg-orange-300 mb-10 
            flex flex-col items-center justify-center mx-auto"
      >
        <h2 className="text-xl text-blue-800 font-semibold">
          [Image Placeholder: Cloud S]
        </h2>
      </div>
      <h1 className="text-4xl font-bold">Cloud Services Details</h1>
      <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">
        We are masters of cloud services as we have developed one of the
        platforms called &quot;Unelma Cloud&quot;. Cloud service as the term may
        refer to a wide range of services delivered on demand to companies and
        customers over the internet. These services are designed to provide
        easy, affordable access to applications and resources, without the need
        for internal infrastructure or hardware.
      </p>
      <button
        onClick={() => router.back()}
        className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
      >
        &larr; Back to Services
      </button>{' '}
      <ContactForm />
      {/*This button can be removed */}
    </main>
  );
};

export default CloudServicesPage;
