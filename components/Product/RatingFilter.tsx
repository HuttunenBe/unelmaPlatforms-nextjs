"use client";

interface RatingFilterProps {
  initialRating?: number;
  onSelect: (rating: number | null) => void;
}

export default function RatingFilter({
  initialRating = 0,
  onSelect,
}: RatingFilterProps) {
  const ratings = [4, 3, 2, 1];

  const baseClasses =
    "rounded-lg border text-sm font-medium transition-colors cursor-pointer px-3 sm:px-4 py-1.5 sm:py-[6px]";

  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 mb-6 border border-gray-200">
      <h2 className="text-base sm:text-lg font-medium mb-3 text-[#0E2839]">
        Rating Filter
      </h2>

      <div className="flex flex-wrap gap-2">
        {/* SHOW ALL */}
        <button
          onClick={() => onSelect(null)}
          className={
            initialRating === 0
              ? `${baseClasses} bg-[#0E2839] text-white border-[#0E2839]`
              : `${baseClasses} bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10`
          }
        >
          Show All
        </button>

        {/* RATING BUTTONS */}
        {ratings.map((r) => {
          const isSelected = initialRating === r;
          return (
            <button
              key={r}
              onClick={() => onSelect(r)}
              className={
                isSelected
                  ? `${baseClasses} bg-[#0E2839] text-white border-[#0E2839]`
                  : `${baseClasses} bg-white text-[#8E8B8B] border-gray-300 hover:bg-[#0E2839]/10`
              }
            >
              Up to {r} ⭐️
            </button>
          );
        })}
      </div>
    </div>
  );
}
