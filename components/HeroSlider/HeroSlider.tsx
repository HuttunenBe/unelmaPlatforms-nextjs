'use client';

import Image from 'next/image';
import React, { useState } from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string; // text inside the dark card
  highlight: string; // bottom large quote
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Maria de Almeida',
    role: 'Senior Product Manager',
    company: 'EDP Comercial',
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Deserunt excepturi voluptatem, omnis nihil hic quae nam. Iure officiis explicabo id natus quos ab molestiae. Maxime alias nesciunt at delectus a.',
    highlight:
      'Your feedback means a lot to us — it helps us make our services even better.',
    image: '/testimonials/1.jpg',
  },
  {
    id: 2,
    name: 'James Carter',
    role: 'CTO',
    company: 'Northwind Systems',
    quote:
      'Working with Unelma has been incredibly smooth. Their team understood our needs quickly and delivered a secure, scalable solution that our customers love.',
    highlight: 'We finally have a platform we can rely on every single day.',
    image: '/testimonials/2.jpg',
  },
  {
    id: 3,
    name: 'Aiko Tanaka',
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
      {/* CARD + ARROWS */}
      <div className="relative w-full max-w-5xl">
        {/* Dark card */}
        <div
          className="
    relative bg-primary-shade-70 text-white rounded-4xl
    md:max-w-none mx-auto
    flex flex-col md:flex-row
    items-center md:items-stretch
    pt-10 pb-10 px-6 md:pr-10 md:pl-52
    w-[800px] h-auto md:h-[260px]
  "
        >
          {/* Image */}
          <div
            className="
    w-48 h-48 mx-auto mb-6
    rounded-[2rem] overflow-hidden shadow-xl
    md:absolute md:left-10 md:top-1/2 md:-translate-y-1/2
    md:w-72 md:h-80
  "
          >
            <Image
              src={active.image}
              alt={active.name}
              width={400}
              height={400}
              className="w-full h-full object-cover transform scale-[1.5]"
            />
          </div>

          {/* Text content */}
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
        </div>

        {/* Left arrow */}
        <button
          onClick={goToPrev}
          aria-label="Previous testimonial"
          className="
    absolute 
    top-1/2 left-0
    -translate-x-1/2 -translate-y-1/2
    w-10 h-10
    rounded-full bg-primary
    flex items-center justify-center
<<<<<<< HEAD
    hover:bg-[#265f7c] transition cursor-pointer
=======
    hover:bg-white-shade-20 transition
>>>>>>> 7b1ec0d9e6dcd5e7d9b2280d9a97d1dc2972921d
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
    w-10 h-10
    rounded-full bg-primary shadow-xl
    flex items-center justify-center
    hover:bg-[#265f7c] transition cursor-pointer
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

      {/* Indicators */}
      <div className="flex items-center gap-2 mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            className={`h-2.5 w-2.5 rounded-full border border-gray-400 transition ${
              index === activeIndex ? 'bg-' : 'bg-white'
            }`}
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
