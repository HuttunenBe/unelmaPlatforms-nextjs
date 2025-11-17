'use client'; 
import { useState, useEffect } from 'react';

export const useMediaQuery = (query: string) => {

  const [matches, setMatches] = useState<boolean>(() => {
  
    if (typeof window.matchMedia === 'function') {
      return window.matchMedia(query).matches;
    }

    return false;
  });

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const media = window.matchMedia(query);
    
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    
    media.addEventListener('change', listener);
    
  
    return () => media.removeEventListener('change', listener);
    
  }, [query]); 
  return matches;
};