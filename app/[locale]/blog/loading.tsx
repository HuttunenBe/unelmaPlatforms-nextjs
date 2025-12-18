'use client';

import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';

interface LoadingProps {
  height?: string;
}

export default function Loading({ height = 'min-h-screen' }: LoadingProps) {
  return (
    <div className={`flex justify-center items-center ${height}`}>
      <LoadingSpinner size="medium" />
    </div>
  );
}
