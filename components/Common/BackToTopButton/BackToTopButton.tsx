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
      className="hidden sm:flex"
      onClick={scrollToTop}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        padding: '16px',
        backgroundColor: '#1b2842ff',
        color: '#ffffff',
        borderRadius: '50%',
        boxShadow:
          '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        border: 'none',
        cursor: 'pointer',
        zIndex: 1000,
        transition: 'background-color 0.3s, transform 0.3s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.backgroundColor = '#1D4ED8';
        e.currentTarget.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.backgroundColor = '#2563EB';
        e.currentTarget.style.transform = 'scale(1)';
      }}
      aria-label="Scroll back to top"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        style={{ height: '24px', width: '24px' }}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>
    </button>
  );
}
