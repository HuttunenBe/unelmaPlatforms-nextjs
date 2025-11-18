"use client";

import { StarIcon } from "@heroicons/react/24/solid";

interface RatingChipProps {
  initialRating?: number;
  onSelect: (rating: number | null) => void;
}

export default function RatingChipFilter({
  initialRating = 0,
  onSelect,
}: RatingChipProps) {
  const ratings = [4, 3, 2, 1];

  const baseClasses =
    "rounded-md border text-xs sm:text-sm transition cursor-pointer flex items-center gap-1";

  return (
    <div
      className="
        flex flex-wrap 
        gap-2 sm:gap-2 
        items-center
      "
    >
      <button
        onClick={() => onSelect(null)}
        className={`
          px-3 py-1 
          ${baseClasses}
          ${
            initialRating === 0
              ? "bg-[#0E2839] text-white border-[#0E2839]"
              : "bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10"
          }
        `}
      >
        Any rating
      </button>

      {ratings.map((r) => {
        const isActive = initialRating === r;

        return (
          <button
            key={r}
            onClick={() => onSelect(r)}
            className={`
              px-3 py-1
              ${baseClasses}
              ${
                isActive
                  ? "bg-[#0E2839] text-white border-[#0E2839]"
                  : "bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10"
              }
            `}
          >
            <span className="flex">
              {Array.from({ length: r }).map((_, i) => (
                <StarIcon
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    isActive ? "text-white" : "text-yellow-500"
                  }`}
                />
              ))}
            </span>

            <span>& up</span>
          </button>
        );
      })}
    </div>
  );
}
