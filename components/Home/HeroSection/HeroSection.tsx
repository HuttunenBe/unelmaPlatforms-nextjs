'use client';

import Image from 'next/image';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      router.push(`/blog?search=${encodeURIComponent(query)}`);
    } else {
      router.push("/blog");
    }
  };
  
  return (
    // min-h-[calc(100vh-XXpx)] ensures it fills the viewport height minus the header height.
    // Adjust '100px' to the exact height of your two-row header!
    <section className="relative flex items-center justify-center w-full h-full min-h-[calc(100vh-100px)] text-gray-900 bg-blue-300"
    style={{ backgroundColor: '#93c5fd' }}>
     
      
      {/* Content Container  */}
      <div className="relative z-10 flex flex-col items-center text-center p-8 max-w-4xl ">
        
        {/* 1. Logo  */}
        <Image
          src="/spacefrog.png" 
          alt="Company Logo"
          width={150}
          height={150}
         
        />
        {/* 2. Headline  */}
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
          WE ARE SOFTWARE DEVELOPMENT COMPANY
        </h2>

        {/* 3. Description Text */}
        <p className="text-xl mt-6 mb-8 max-w-lg">
        In other words, we are the operator of a software platform development company intended to develop business-specific software and offer IT consulting services.
        </p>
        
      {/* 4. Search Bar */}
        <form
          onSubmit={handleSearch}
          className="w-full max-w-md bg-white rounded-lg mb-8 shadow-2xl border-4 border-blue-500/50"
        >
          <div className="flex items-center p-1">
            <input
              type="search"
              placeholder="Search our blog or services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="grow p-3 text-lg text-gray-800 bg-transparent border-none focus:outline-none"
            />
            <button
              type="submit"
              className="p-3 ml-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
              aria-label="Search"
            >
              Search
            </button>
          </div>
        </form>
        
        {/* 5. Get Started Button */}
        <button className="px-8 py-3 text-xl font-bold bg-blue-600 rounded-lg shadow-2xl hover:bg-blue-700 transition-colors">
          Get Started Today
        </button>
        
      </div>
    </section>
  );
}