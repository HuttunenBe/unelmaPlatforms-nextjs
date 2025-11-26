'use client';
import ContactForm from '@/components/ContactPage/ContactForm/ContactForm';
import { useRouter } from 'next/navigation';
import Navigation from '../navigation';

const AiMachineLearningPage = () => {
  const router = useRouter();
  return (
    <main className="min-h-screen flex flex-col items-center pt-36 bg-gray-900 text-white">
      <div
        className="w-[500px] h-80 bg-yellow-200 mb-10 
            flex flex-col items-center justify-center mx-auto"
      >
        <h2 className="text-xl text-blue-800 font-semibold">
          [Image Placeholder: Ai machine learning]
        </h2>
      </div>
      <h1 className="text-4xl font-bold">AI Machine Learning Details</h1>
      <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">
        We deliver AI-driven solutions to our clients by providing world-class
        AI expertise and tooling for computer vision, natural language
        processing and machine learning. We have previously developed Unelma.AI
        an artificial intelligence as service with a strong foundation in
        academia and practice. The company’s purpose is to democratize
        artificial intelligence and help its customers become AI-first
        companies, transforming and creating a new business using AI. Unelma.AI
        executes AI projects to solve practical business problems.!
      </p>
      <Navigation />
      <button
        onClick={() => router.back()}
        className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
      >
        &larr; Back to Services
      </button>{' '}
      <h2 className="text-2xl font-semibold text-black mb-4">Have a Query?</h2>
      <div className="mb-10">
        <ContactForm />
      </div>
    </main>
  );
};

export default AiMachineLearningPage;
