'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const t = useTranslations('Home');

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
    min-h-[100vh] md:min-h-screen
    bg-[url('/home-page/hero-img.avif')]
    bg-cover bg-center
    pt-10 md:pt-32       
    flex items-center    
    justify-center       
    text-center"
    >
      {/* MAIN CONTAINER  */}
      <div className="max-w-3xl px-4">
        <Image
          src="/home-page/unelma-logo-big.svg"
          alt="Unelma logotype"
          width={127}
          height={154}
          className="
    mx-auto mb-6 h-auto
    [@media(max-width:1199px)]:w-[110px]
    md:w-[128px]
    [@media(max-width:1199px)_and_(max-height:700px)]:w-[84px]
  "
          priority
        />
        {/* MAIN HEADER */}
        <h1 className="text-white [@media(max-width:1199px)_and_(max-height:700px)]:text-sm text-base [@media(max-width:1199px)]:text-2xl md:text-4xl font-semibold leading-relaxed uppercase tracking-wide">
          <span className="block">{t('heroLine1')}</span>
          <span className="block">{t('heroLine2')}</span>
          <span className="block">{t('heroLine3')}</span>
        </h1>

        {/* DESCRIPTION */}
        <p className="text-white mt-4 uppercase [@media(max-width:1199px)_and_(max-height:700px)]:text-[10px] [@media(max-width:1199px)]:text-sm md:text-sm leading-relaxed px-8 md:px-0">
          {t('heroDescription')}
        </p>

        {/* SEARCH BAR */}
        <form
          onSubmit={handleSearch}
          className="mt-6 flex justify-center px-4 sm:mt-8"
        >
          <div
            className="
    flex w-full
    max-w-sm sm:max-w-lg
    [@media(max-width:1199px)]:max-w-md
    overflow-hidden rounded-lg border border-white/80 bg-white/20
  "
          >
            <input
              type="search"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="
    flex-1 bg-white/90
    px-3 py-2 text-sm
    sm:px-4 sm:py-3 sm:text-base
    [@media(max-width:1199px)]:px-3
    [@media(max-width:1199px)]:py-2
    [@media(max-width:1199px)]:text-sm
    text-black placeholder-gray-400 focus:outline-none
  "
            />
            <button
              type="submit"
              aria-label={t('searchButton')}
              className="
    relative inline-flex items-center justify-center overflow-hidden
    px-4 py-2 text-sm
    sm:px-6 sm:py-3 sm:text-base
    [@media(max-width:1199px)]:px-4
    [@media(max-width:1199px)]:py-2
    [@media(max-width:1199px)]:text-sm
    text-white bg-primary hover:bg-primary
    rounded-r-lg border-r-2 border-t-2 border-b-2
    transition duration-300 ease-out group
  "
            >
              {/* OVERLAY */}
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

              <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease-out">
                {t('searchButton')}
              </span>

              {/* INVISIBLE COPY */}
              <span className="relative invisible">{t('searchButton')}</span>
            </button>
          </div>
        </form>

        {/* GET STARTED */}
        <button
          onClick={() => (window.location.href = '/products')}
          className="relative inline-flex items-center justify-start overflow-hidden
             mt-10 px-6 py-2 rounded-lg
             bg-white text-black border-2 border-transparent
             transition-colors duration-500 ease-in-out group
             hover:bg-transparent hover:text-white hover:border-white
             text-base md:text-xl"
        >
          <span
            className="pointer-events-none w-32 h-32 rotate-45 translate-x-12 -translate-y-2
               absolute left-0 top-0 bg-white opacity-[3%]"
          />

          <span
            className="pointer-events-none absolute top-0 left-0 w-48 h-48 -mt-1
               rotate-45 -translate-x-8 -translate-y-24 bg-white opacity-100
               transition-transform duration-500 ease-in-out
               group-hover:-translate-x-56"
          />

          <span className="relative w-full text-center font-semibold tracking-wide">
            {t('getStarted')}
          </span>
        </button>
      </div>
    </section>
  );
}
