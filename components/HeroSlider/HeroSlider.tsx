'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';

type TestimonialId = 't1' | 't2' | 't3' | 't4';

interface TestimonialMeta {
  id: TestimonialId;
  image: string;
}

const testimonials: TestimonialMeta[] = [
  { id: 't1', image: '/testimonials/1.jpg' },
  { id: 't2', image: '/testimonials/2.jpg' },
  { id: 't3', image: '/testimonials/3.jpg' },
  { id: 't4', image: '/testimonials/4.jpg' },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = useTranslations('HeroSlider');

  const totalSlides = testimonials.length;
  const activeMeta = testimonials[activeIndex];
  const id = activeMeta.id;

  const name = t(`${id}.name` as const);
  const role = t(`${id}.role` as const);
  const company = t(`${id}.company` as const);
  const quote = t(`${id}.quote` as const);
  const highlight = t(`${id}.highlight` as const);

  const goToPrev = () => {
    setActiveIndex(prevIndex =>
      prevIndex === 0 ? totalSlides - 1 : prevIndex - 1,
    );
  };

  const goToNext = () => {
    setActiveIndex(prevIndex =>
      prevIndex === totalSlides - 1 ? 0 : prevIndex + 1,
    );
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full max-w-5xl">
        {/* MOBILE CARD */}
        <div className="block md:hidden">
          <div className="relative w-full max-w-[210px] mx-auto">
            {/* CARD */}
            <div
              className="
        bg-primary-shade-70 text-white rounded-4xl
        flex flex-col items-center
        w-full
        pt-12 pb-8 px-0
      "
            >
              {/* IMAGE */}
              <div
                className="
          overflow-hidden rounded-4xl shadow-xl
          w-[240px] h-60 -mt-6
        "
              >
                <Image
                  src={activeMeta.image}
                  alt={name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* TEXT */}
              <div className="mt-5 px-4 text-center flex flex-col justify-between h-[180px]">
                <p className="text-xs leading-relaxed">{quote}</p>
                <div className="mt-3">
                  <p className="font-semibold text-sm">{name}</p>
                  <p className="text-[11px] opacity-80">
                    {role} at {company}
                  </p>
                </div>
              </div>
            </div>

            {/* LEFT ARROW */}
            <button
              onClick={goToPrev}
              aria-label={t('ariaPrev')}
              className="
        absolute
        top-1/2
        -left-15
        -translate-y-1/2
        w-9 h-9 border border-white
        rounded-full bg-primary
        flex items-center justify-center
        hover:bg-primary-shade-70 transition
      "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4 text-white"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* RIGHT ARROW */}
            <button
              onClick={goToNext}
              aria-label={t('ariaNext')}
              className="
        absolute
        top-1/2
        -right-15
        -translate-y-1/2
        w-9 h-9 border border-white
        rounded-full bg-primary shadow-xl
        flex items-center justify-center
        hover:bg-primary-shade-70 transition cursor-pointer
      "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4 text-white"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* DESKTOP CARD */}
        <div className="hidden md:block">
          <div
            className="
              relative bg-primary-shade-70 text-white rounded-4xl
              md:max-w-none mx-auto
              flex flex-col md:flex-row
              items-center md:items-stretch
              pt-10 pb-10 px-6 md:pr-10 md:pl-52
              w-full max-w-xs sm:max-w-sm md:w-[800px]
              h-auto md:h-[260px]
            "
          >
            {/* IMAGE */}
            <div
              className="
                rounded-4xl overflow-hidden shadow-xl
                w-40 h-40 sm:w-48 sm:h-48
                md:absolute md:left-10 md:top-1/2 md:-translate-y-1/2
                md:w-80 md:h-80
              "
            >
              <Image
                src={activeMeta.image}
                alt={name}
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT*/}
            <div className="ml-0 mt-6 md:mt-0 md:ml-40 flex flex-col justify-center">
              <p className="text-sm md:text-base leading-relaxed mb-6">
                {quote}
              </p>
              <div className="mt-4">
                <p className="font-semibold">{name}</p>
                <p className="text-xs md:text-sm opacity-80">
                  {role} at {company}
                </p>
              </div>
            </div>

            {/* LEFT ARROW */}
            <button
              onClick={goToPrev}
              aria-label={t('ariaPrev')}
              className="
    absolute top-1/2 left-0
    -translate-x-1/2 -translate-y-1/2

    w-12 h-12
    rounded-full
    bg-primary
    border border-white
    shadow-xl

    flex items-center justify-center
    cursor-pointer

    transition-transform duration-150 ease-out
    hover:scale-110
    active:scale-100
  "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5 text-white"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* RIGHT ARROW */}
            <button
              onClick={goToNext}
              aria-label={t('ariaNext')}
              className="
    absolute top-1/2 right-0
    translate-x-1/2 -translate-y-1/2

    w-12 h-12
    rounded-full
    bg-primary
    border border-white
    shadow-xl

    flex items-center justify-center
    cursor-pointer

    transition-transform duration-150 ease-out
    hover:scale-110
    active:scale-100
  "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5 text-white"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* INDICATORS */}
      <div className="flex items-center gap-3 mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            aria-label={t('dotLabel', { index: index + 1 })}
            className={`
              h-3 w-3 rounded-full border transition
              border-primary-shade-70
              ${index === activeIndex ? 'bg-white' : 'bg-primary-shade-70'}
            `}
          />
        ))}
      </div>

      {/* BOTTOM QUOTE */}
      <div
        className="
  mt-10
  w-full
  max-w-3xl
  h-[120px]
  overflow-hidden
  text-center
"
      >
        <p className="text-base md:text-xl text-gray-800">“{highlight}”</p>
        <p className="mt-3 text-sm md:text-base text-gray-500">
          – {t('signature')}
        </p>
      </div>
    </div>
  );
}
