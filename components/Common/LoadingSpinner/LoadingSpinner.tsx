'use client';
import { FC } from 'react';
import { LoadingSpinnerProps } from '@/types/loading.types';

const LoadingSpinner: FC<LoadingSpinnerProps> = ({
  color = '#2a7db1',
  size = 'medium',
}) => {
  return (
    <div
      className={`loading-spinner loading-spinner--${size}`}
      style={{ borderTopColor: color }}
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;
