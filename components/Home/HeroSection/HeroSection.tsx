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
        {/* Logo  */}
        <Image
          src="/home-page/unelma-logo-big.png"
          alt="Unelma logotype"
          width={127}
          height={154}
          className="mx-auto mb-6"
          priority
        />
        {/* Headline  */}
        <h1 className="text-white text-2xl md:text-4xl font leading-snug md:leading-tight uppercase">
          <span className="inline md:block md:mr-1">We are</span>
          <span className="inline md:block md:mr-1">
            a software platform development
          </span>
          <span className="">company</span>
        </h1>

        {/* Description Text */}
        <p className="text-white mt-4 uppercase text-sm ">
          In other words, we are the operator of a software platform development
          company intended to develop business-specific software and offer IT
          consulting services.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-6 flex justify-center px-4 sm:mt-8"
        >
          <div className="flex w-full max-w-sm sm:max-w-lg overflow-hidden rounded-lg border border-white/80 bg-white/20">
            <input
              type="search"
              placeholder="Type to search for a blog..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 bg-white/90 px-3 py-2 text-sm sm:px-4 sm:py-3 sm:text-base text-black placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 sm:px-6 sm:py-3 text-white bg-primary hover:bg-[#1d6184] transition rounded-r-lg border-r-2 border-t-2 border-b-2 text-sm sm:text-base cursor-pointer"
              aria-label="Search"
            >
              Search
            </button>
          </div>
        </form>

        {/* Get Started Button */}
        <button className="mt-4 px-6 py-2 bg-primary hover:bg-[#265f7c] text-white text-base sm:text-lg md:text-xl rounded-lg hover:text-white transition ease-in-out duration-300 cursor-pointer">
          Get Started
        </button>
      </div>
    </section>
  );
}
