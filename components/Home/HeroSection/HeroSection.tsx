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
              aria-label="Search"
              className="relative inline-flex items-center justify-center overflow-hidden
             px-4 py-2 sm:px-6 sm:py-3
             text-white bg-primary hover:bg-primary
             rounded-r-lg border-r-2 border-t-2 border-b-2
             transition duration-300 ease-out group
             text-sm sm:text-base"
            >
              {/* Sliding overlay with search icon */}
              <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-primary group-hover:translate-x-0 ease-out">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </span>

              {/* Text layer that slides out */}
              <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease-out">
                Search
              </span>

              {/* Invisible copy to preserve button size */}
              <span className="relative invisible">Search</span>
            </button>
          </div>
        </form>

        {/* Get Started Button */}
        <button
          className="relative inline-flex items-center justify-start overflow-hidden
             mt-10 px-6 py-2 rounded-lg
             bg-white text-black border-2 border-transparent
             transition-colors duration-500 ease-in-out group
             hover:bg-transparent hover:text-white hover:border-white
             text-base sm:text-lg md:text-xl"
        >
          {/* Subtle highlight */}
          <span
            className="pointer-events-none w-32 h-32 rotate-45 translate-x-12 -translate-y-2
               absolute left-0 top-0 bg-white opacity-[3%]"
          />

          {/* Main animated square – reverse animation */}
          <span
            className="pointer-events-none absolute top-0 left-0 w-48 h-48 -mt-1
               rotate-45 -translate-x-8 -translate-y-24 bg-white opacity-100
               transition-transform duration-500 ease-in-out
               group-hover:-translate-x-56"
          />

          {/* Text */}
          <span className="relative w-full text-center font-semibold tracking-wide">
            Get Started
          </span>
        </button>
      </div>
    </section>
  );
}
