
'use client'; 

import React from 'react';
import { useScrollPosition } from '@/hooks/useScrollPosition'; 

export default function BackToTopButton() {
  
  const isVisible = useScrollPosition(400); 

  const scrollToTop = () => {
   
    window.scrollTo({
      top: 0,
      behavior: 'smooth', 
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
     
      className="backToTopBtn"
      aria-label="Scroll back to top"
    >
      ↑
      {/* this arrow can be replaced with something more suitable */}
    </button>
  );
}