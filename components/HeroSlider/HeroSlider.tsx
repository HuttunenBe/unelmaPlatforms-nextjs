'use client';
// Removed import Image from 'next/image';
// Removed import Link from 'next/link';

import React, { useState } from 'react';

// --- Helper for conditional background colors ---
const slideColors = [
  'bg-[#e0bfa5]', // 1st child
  'bg-[#81aa8e]', // 2nd child
  'bg-[#8d6f96]', // 3rd child
  'bg-[#81575c]', // 4th child
];

//Mock data here:

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  image: string;
  href: string;
}

const mockSlides: Slide[] = [
  {
    id: 1,
    title: 'Welcome to Our Blog!',
    subtitle: 'Read our latest posts and guides.',
    buttonText: 'Explore Blogs',
    image: 'https://placehold.co/200x100/A0C4FF/ffffff?text=Image+1',
    href: '/blog',
  },
  {
    id: 2,
    title: 'New Product Launch',
    subtitle: 'Check out the features of our new platform.',
    buttonText: 'See Features',
    image: 'https://placehold.co/200x100/BDB2FF/ffffff?text=Image+2',
    href: '/features'
  },
  {
    id: 3,
    title: 'Join Our Community',
    subtitle: 'Start contributing and share your knowledge.',
    buttonText: 'Get Started',
    image: 'https://placehold.co/200x100/FFC6FF/ffffff?text=Image+3',
    href: '/community'
  },
  {
    id: 4,
    title: 'Go to work!',
    subtitle: 'Get your shit together and start working!.',
    buttonText: 'Get to work!',
    image: 'https://placehold.co/200x100/FFD8BE/ffffff?text=Image+4',
    href: '/work'
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = mockSlides.length;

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
    
    <div className="relative w-full max-w-[900px] h-[500px] mx-auto mb-10 overflow-hidden pb-[30px] shadow-xl rounded-lg">
      
   
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {mockSlides.map((slide, index) => (
         
          <div 
            key={slide.id} 
            className={`min-w-full flex flex-col justify-center items-center text-center p-5 pb-10 ${slideColors[index % slideColors.length]} rounded-lg`}
          >
            {/* Using a standard img tag for robust placeholder display */}
            <img
              src={slide.image}
              alt={slide.title}
              width={200}
              height={100}
              className="rounded-lg mb-4 w-auto h-auto"
              loading="lazy"
            />

            <h2 className='text-3xl font-bold mb-2'>{slide.title}</h2>
            <p className='text-lg mb-6'>{slide.subtitle}</p>

            
            <a 
              href={slide.href} 
              className="mt-5 px-5 py-2 bg-blue-500 text-white no-underline rounded hover:bg-blue-600 transition"
            >
              {slide.buttonText}
            </a>
          </div>
        ))}
      </div>

     
      <button 
        onClick={goToPrev} 
        className="absolute top-1/2 -translate-y-1/2 bg-[#4183ae]/50 hover:bg-[#4183ae]/80 text-white border-none p-2.5 px-4 cursor-pointer z-10 text-xl left-2.5 rounded-full transition"
        aria-label="Previous Slide"
      >
        &#10094; {/* Left arrow */}
      </button>
      <button 
        onClick={goToNext} 
        className="absolute top-1/2 -translate-y-1/2 bg-[#4183ae]/50 hover:bg-[#4183ae]/80 text-white border-none p-2.5 px-4 cursor-pointer z-10 text-xl right-2.5 rounded-full transition"
        aria-label="Next Slide"
      >
        &#10095; {/* Right arrow */}
      </button>

      
      <div className="absolute bottom-0 w-full text-center z-50 py-2">
        {mockSlides.map((_, index) => (
          
          <span
            key={index}
            className={`inline-block w-2.5 h-2.5 mx-1.5 rounded-full cursor-pointer transition ${
              index === activeIndex ? 'bg-blue-500 w-3 h-3' : 'bg-black/30'
            }`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></span>
        ))}
      </div>
    </div>
  );
}