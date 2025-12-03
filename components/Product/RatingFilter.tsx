"use client";

import { useState } from "react";
import { StarIcon as SolidStarIcon } from "@heroicons/react/24/solid";
import { StarIcon as OutlineStarIcon } from "@heroicons/react/24/outline";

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
    initialRating || null
  );

  const handleClick = (rating: number) => {
    const newRating = selectedRating === rating ? null : rating;
    setSelectedRating(newRating);
    onSelect(newRating);
  };

  return (
    <div className="flex items-center gap-1 cursor-pointer">
      {Array.from({ length: maxRating }).map((_, i) => {
        const ratingValue = i + 1;
        const isFilled = selectedRating !== null && ratingValue <= selectedRating;
        const Star = isFilled ? SolidStarIcon : OutlineStarIcon;

        return (
          <Star
            key={i}
            className={`w-6 h-6 ${
              isFilled ? "text-yellow-400" : "text-gray-300"
            } hover:text-yellow-400 transition`}
            onClick={() => handleClick(ratingValue)}
          />
        );
      })}
    </div>
  );
}
