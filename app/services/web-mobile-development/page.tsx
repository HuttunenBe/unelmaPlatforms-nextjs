'use client';
import { useRouter } from 'next/navigation';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';

const WebMobileDevelopmentPage = () => {
  const router = useRouter();
  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">
      <div
        className="w-[500px] h-80 bg-violet-200 mb-10 
            flex flex-col items-center justify-center mx-auto"
      >
        <h2 className="text-xl text-blue-800 font-semibold">
          [Image Placeholder: Web Development]
        </h2>
      </div>
      <h1 className="text-4xl font-bold">Web Mobile Development Details</h1>
      <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">
        We started our company in 2015 with web and mobile development for small
        local clients which we believe are critical application areas for
        computer science. Many of the largest technology companies including
        ours maintain large-scale web applications, providing services such as
        social media, search, advertising and video and audio streaming. Mobile
        application development has become a major part of the software industry
        over the last decade, with established as well as new companies
        developing thousands of mobile games and utilities.
      </p>

      <p>We know this shit! Request a quote, you will not be disappointed. </p>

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

export default WebMobileDevelopmentPage;
