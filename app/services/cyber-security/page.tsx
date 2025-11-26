'use client';
import { useRouter } from 'next/navigation';
import Navigation from '../navigation';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';

const CyberSecurityPage = () => {
  const router = useRouter();
  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">
      <Navigation />
      <div
        className="w-[500px] h-80 bg-green-200 mb-12 
            flex flex-col items-center justify-center mx-auto"
      >
        <h2 className="text-xl text-blue-800 font-semibold">
          [Image Placeholder: Cyber Security]
        </h2>
      </div>
      <h1 className="text-4xl font-bold">Cyber Security Details</h1>
      <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">
        Cyber security is fundamental in today&apos;s day and age. We provide
        you with cyber security tools and services with a wide range of Open Web
        Application Security Project®toolbox that can help you and your company
        in security-related tasks efficiently and conveniently.
      </p>

      {/*This button can be removed */}
      <button
        onClick={() => router.back()}
        className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
      >
        &larr; Back to Services
      </button>
      <ContactForm />
    </main>
  );
};

export default CyberSecurityPage;
