'use client';
import { useRouter } from 'next/navigation';
import Navigation from '../navigation';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import { useTranslations } from 'next-intl';

const DataManagementPage = () => {
  const router = useRouter();
  const t = useTranslations('ServiceData');
  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">
      <Navigation />

      <div
        className="w-[500px] h-80 bg-blue-200 mb-10 
            flex flex-col items-center justify-center mx-auto"
      >
        <h2 className="text-xl text-blue-800 font-semibold">
          [Image Placeholder: Data Management]
        </h2>
      </div>
      <h1 className="text-4xl font-bold">Data Management Details</h1>
      <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">
        Data management is collecting, organizing, protecting, and storing an
        organization&apos;s data so it can be analyzed for business decisions.
        As organizations create and consume data at unprecedented rates, data
        management solutions become essential for making sense of the vast data.
        We at Unelma Platforms can help you with different data management
        products and services. Some common data management platforms we have
        developed include UnelmaCRM, analytics and social proof tools and
        services.
      </p>

      <button
        onClick={() => router.back()}
        className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
      >
        &larr; Back to Services
      </button>
      {/*This button can be removed */}
      <ContactForm />
    </main>
  );
};

export default DataManagementPage;
