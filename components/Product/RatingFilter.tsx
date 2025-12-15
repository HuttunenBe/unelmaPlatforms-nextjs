'use client';

import { useState, useEffect } from 'react';
import { StarIcon as SolidStarIcon } from '@heroicons/react/24/solid';
import { StarIcon as OutlineStarIcon } from '@heroicons/react/24/outline';

interface RatingStarFilterProps {
  initialRating?: number;
  onSelect: (rating: number | null) => void;
  maxRating?: number;
}

export default function RatingStarFilter({
  initialRating = 0,
  onSelect,
  maxRating = 5,
}: RatingStarFilterProps) {
  const [selectedRating, setSelectedRating] = useState<number | null>(
    initialRating || null,
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedRating(initialRating || null);
  }, [initialRating]);

  const handleClick = (rating: number) => {
    const newRating = selectedRating === rating ? null : rating;
    setSelectedRating(newRating);
    onSelect(newRating);
  };

  return (
    <div className="flex items-center gap-1 cursor-pointer">
      {Array.from({ length: maxRating }).map((_, i) => {
        const ratingValue = i + 1;
        const isFilled =
          selectedRating !== null && ratingValue <= selectedRating;
        const Star = isFilled ? SolidStarIcon : OutlineStarIcon;

        return (
          <Star
            key={i}
            className={`w-4 h-4 
  ${isFilled ? 'text-black' : 'text-black'} 
  hover:text-black transition`}
            onClick={() => handleClick(ratingValue)}
          />
        );
      })}
    </div>
  );
}
