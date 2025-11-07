'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      router.push(`/blog?search=${encodeURIComponent(query)}`);
    } else {
      router.push('/blog');
    }
  };

  return (
    <section
      className="relative
    min-h-[90vh] md:min-h-screen
    bg-[url('/home-page/hero-img.jpg')]
    bg-cover bg-center
    pt-24 md:pt-32       
    flex items-center    
    justify-center       
    text-center"
    >
      {/* Content Container  */}
      <div className="max-w-3xl px-4">
        {/* 1. Logo  */}
        <Image
          src="/home-page/unelma-logo-big.png"
          alt="Unelma logotype"
          width={127}
          height={154}
          className="mx-auto mb-6"
          priority
        />
        {/* 2. Headline  */}
        <h1 className="text-white text-1xl md:text-4xl font leading-snug md:leading-tight uppercase">
          <span className="inline md:block md:mr-1">We are a</span>
          <span className="inline md:block md:mr-1">
            software platform development
          </span>
          <span className="">company</span>
        </h1>

        {/* 3. Description Text */}
        <p className="text-white mt-4 uppercase text-sm ">
          In other words, we are the operator of a software platform development
          company intended to develop business-specific software and offer IT
          consulting services.
        </p>

        {/* 4. Search Bar */}
        <form onSubmit={handleSearch} className="mt-8 flex justify-center">
          <div className="flex w-full max-w-lg overflow-hidden rounded-lg border border-white/80 bg-white/20">
            <input
              type="search"
              placeholder="Type to search for a blog..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 bg-white/90 px-4 py-3 text-black placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 text-white bg-[#1f6d94] hover:bg-[#1d6184] transition rounded-r-lg border-r-2 border-t-2 border-b-2"
              aria-label="Search"
            >
              Search
            </button>
          </div>
        </form>

        {/* 5. Get Started Button */}
        <button className="mt-4 pt-2 pb-2 pl-6 pr-6 bg-white text-black text-xl rounded-lg hover:bg-black hover:text-white transition easy-in-out duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
}
