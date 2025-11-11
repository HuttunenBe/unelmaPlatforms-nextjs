'use client'
import { useRouter } from "next/navigation";
// import Image from "next/image";

const DataSciencePage = () => {
    const router = useRouter();
    return (
      <main className="min-h-screen flex flex-col items-center pt-12">

      <button 
          onClick={() => router.back()} 
          className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
        >
          &larr; Back to Services
        </button>{/*This button can be removed */}

      <div className="w-[500px] h-80 bg-red-200 mb-10 
            flex flex-col items-center justify-center mx-auto">
            <h2 className="text-xl text-blue-800 font-semibold">
                [Image Placeholder: Data Science]
            </h2>
        </div>

        <h1 className="text-4xl font-bold">Data Science Details</h1>
        <p className="mt-4 text-gray-600 text-lg leading-relaxed text-center mb-16 items-center max-w-3xl">Our core set of skills lies in data science and artificial intelligence. We know that data science is an interdisciplinary field that uses scientific methods, processes, algorithms and systems to extract or extrapolate knowledge and insights from noisy, structured and unstructured data, and apply knowledge from data across a broad range of application domains. Previously, we have developed AI-powered email applications which have scaled to millions of users and subscribers. Feel free to contact us if you would need help with data science-related services.</p>


        <button 
          onClick={() => router.back()} 
          className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
        >
          &larr; Back to Services
        </button>


      </main>
    );
  };
  
  export default DataSciencePage;