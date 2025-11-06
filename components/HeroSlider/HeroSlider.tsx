'use client';
import Image from 'next/image';
import Link from 'next/link';

import React, { useState } from 'react';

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
    image: '/unelma.png',
    href: '/blog',
  },
  {
    id: 2,
    title: 'New Product Launch',
    subtitle: 'Check out the features of our new platform.',
    buttonText: 'See Features',
    image: '/unelma.png',
    href: '/features'
  },
  {
    id: 3,
    title: 'Join Our Community',
    subtitle: 'Start contributing and share your knowledge.',
    buttonText: 'Get Started',
    image: '/unelma.png',
    href: '/community'
  },
  {
    id: 4,
    title: 'Go to work!',
    subtitle: 'Get your shit together and start working!.',
    buttonText: 'Get to work!',
    image: '/unelma.png',
    href: '/work'
  },
];

//End of Mock:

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
    <div className="slider-container"> 
      
     
      <div
        className="slider-track" 
        style={{
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
      
        {mockSlides.map(slide => (
          <div key={slide.id} className="slide-item">
            <Image
              src={slide.image}
              alt={slide.title}
              width={200}
              height={100}
              className="rounded-lg mb-4 w-auto h-auto"
            />

            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>

            <Link href={slide.href} className="slider-button">
              {slide.buttonText}
            </Link>
          </div>
        ))}
      </div> 
     
      <button onClick={goToPrev} className="slider-control prev">
        &#10094; {/* Left arrow */}
      </button>
      <button onClick={goToNext} className="slider-control next">
        &#10095; {/* Right arrow */}
      </button>

      {/* Slide Indicators */}
      <div className="slider-indicators">
        {mockSlides.map((_, index) => (
          <span
            key={index}
            className={`indicator ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          ></span>
        ))}
      </div>
          
    </div> 
  );
}