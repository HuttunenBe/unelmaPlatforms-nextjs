"use client"
import { FC } from 'react';
import { LoadingSpinnerProps } from '@/types/loading.types';

// NOTE: Ensure your global CSS contains the .loading-spinner styles and the @keyframes spin animation.

const LoadingSpinner: FC<LoadingSpinnerProps> = ({ color = "#3b82f6", size = "medium" }) => {
  
  // The size prop is used to inject the specific size class (e.g., loading-spinner--small)
  // The color is injected directly via the style prop to set borderTopColor.
  
  return (
    <div 
      className={`loading-spinner loading-spinner--${size}`}
      style={{ borderTopColor: color }} 
      role="status" // Good accessibility practice
      aria-live="polite" // Indicates that this content is updating
    >
      {/* Optional: Add a visually hidden span for screen readers */}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default LoadingSpinner;