'use client';

import React from 'react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export default function BackToTopButton() {
  const isVisible = useScrollPosition(400);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="
        fixed
        bottom-20 right-6
        p-3               
        rounded-full
        bg-primary
        text-white
        shadow-lg
        hover:bg-[#1d6184]  
        hover:scale-110  
        transition
        z-50
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 stroke-current"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={3}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 12l7-7m0 0l7 7m-7-7v14"
        />
      </svg>
    </button>
  );
}
