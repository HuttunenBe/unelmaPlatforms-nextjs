'use client';

import Image from 'next/image';
import React, { useState } from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  highlight: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Martin Almeida',
    role: 'Senior Product Manager',
    company: 'EDP',
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Deserunt excepturi voluptatem, omnis nihil hic quae nam. Iure officiis explicabo id natus quos',
    highlight:
      'Your feedback means a lot to us — it helps us make our services even better.',
    image: '/testimonials/1.jpg',
  },
  {
    id: 2,
    name: 'Jasmine Carter',
    role: 'CTO',
    company: 'Northwind Systems',
    quote:
      'Working with Unelma has been incredibly smooth. Their team understood our needs quickly and delivered a secure, scalable solution that our customers love.',
    highlight: 'We finally have a platform we can rely on every single day.',
    image: '/testimonials/2.jpg',
  },
  {
    id: 3,
    name: 'Lilith Tanaka',
    role: 'Head of Operations',
    company: 'Kairo Labs',
    quote:
      'From kick-off to launch, communication was clear and deadlines were always met. The attention to detail and reliability really stood out.',
    highlight:
      'Unelma feels less like a vendor and more like part of our own team.',
    image: '/testimonials/3.jpg',
  },
  {
    id: 4,
    name: 'Liam O’Connor',
    role: 'Founder',
    company: 'Brightline Studio',
    quote:
      'We needed a cloud-native solution that could grow with us. Unelma delivered exactly that and supported us at every step of the journey.',
    highlight:
      'Their mix of creativity and engineering discipline is hard to find.',
    image: '/testimonials/4.jpg',
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = testimonials.length;
  const active = testimonials[activeIndex];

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
          <div className="relative w-full max-w-[260px] mx-auto">
            {/* CARD */}
            <div
              className="
        bg-primary-shade-70 text-white rounded-4xl
        flex flex-col items-center
        w-full
        pt-16 pb-10 px-0
      "
            >
              {/* IMAGE */}
              <div
                className="
          overflow-hidden rounded-[2rem] shadow-xl
          w-[320px] h-[320px] -mt-6
        "
              >
                <Image
                  src={active.image}
                  alt={active.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* TEXT */}
              <div className="mt-6 px-6 text-center flex flex-col justify-between h-[220px]">
                <p className="text-sm leading-relaxed">{active.quote}</p>
                <div className="mt-4">
                  <p className="font-semibold">{active.name}</p>
                  <p className="text-xs opacity-80">
                    {active.role} at {active.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Left arrow */}
            <button
              onClick={goToPrev}
              aria-label="Previous testimonial"
              className="
        absolute
        top-1/2
        -left-26
        -translate-y-1/2
        w-12 h-12 border border-white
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
                className="w-5 h-5 text-white"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Right arrow */}
            <button
              onClick={goToNext}
              aria-label="Next testimonial"
              className="
        absolute
        top-1/2
        -right-26
        -translate-y-1/2
        w-12 h-12 border border-white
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
                className="w-5 h-5 text-white"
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
                rounded-[2rem] overflow-hidden shadow-xl
                w-40 h-40 sm:w-48 sm:h-48
                md:absolute md:left-10 md:top-1/2 md:-translate-y-1/2
                md:w-80 md:h-80
              "
            >
              <Image
                src={active.image}
                alt={active.name}
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT*/}
            <div className="ml-0 mt-6 md:mt-0 md:ml-40 flex flex-col justify-center">
              <p className="text-sm md:text-base leading-relaxed mb-6">
                {active.quote}
              </p>
              <div className="mt-4">
                <p className="font-semibold">{active.name}</p>
                <p className="text-xs md:text-sm opacity-80">
                  {active.role} at {active.company}
                </p>
              </div>
            </div>

            {/* Left arrow */}
            <button
              onClick={goToPrev}
              aria-label="Previous testimonial"
              className="
    absolute 
    top-1/2 left-0
    -translate-x-1/2 -translate-y-1/2
    w-12 h-12 border border-white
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
                className="w-5 h-5 text-white"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Right arrow */}
            <button
              onClick={goToNext}
              aria-label="Next testimonial"
              className="
    absolute 
    top-1/2 right-0
    translate-x-1/2 -translate-y-1/2
    w-12 h-12 border border-white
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
                className="w-5 h-5 text-white"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex items-center gap-3 mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            className={`
              h-3 w-3 rounded-full border transition
              border-primary-shade-70
              ${index === activeIndex ? 'bg-white' : 'bg-primary-shade-70'}
            `}
          />
        ))}
      </div>

      {/* Bottom quote */}
      <p className="mt-10 text-lg md:text-xl text-gray-800 text-center max-w-3xl">
        “{active.highlight}”
      </p>
      <p className="mt-3 text-sm text-gray-500">– Unelma team</p>
    </div>
  );
}
