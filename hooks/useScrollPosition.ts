
import { useState, useEffect } from 'react';

/**
 * Custom hook to track the vertical scroll position of the window.
 * @param threshold The scroll position (in pixels) after which the hook returns true.
 * @returns boolean: true if the scroll position is past the threshold.
 */

export const useScrollPosition = (threshold: number = 200) => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    
    const handleScroll = () => {
      
      const isScrolledPast = window.scrollY > threshold;
      setShowButton(isScrolledPast);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  return showButton;
};