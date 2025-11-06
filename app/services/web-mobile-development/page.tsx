'use client'
import { useRouter } from "next/navigation";


const WebMobileDevelopmentPage = () => {
    const router = useRouter();
    return (
      <main className="min-h-screen flex flex-col items-center pt-12">
      
        <h1 className="text-4xl font-bold">Web Mobile Development Details</h1>
        <p className="mt-4 text-gray-600">This page will eventually contain details about our Web Mobile Development services.</p>


        <button 
          onClick={() => router.back()} 
          className="mt-8 mb-8 p-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
        >
          &larr; Back to Services
        </button>


      </main>
    );
  };
  
  export default WebMobileDevelopmentPage;