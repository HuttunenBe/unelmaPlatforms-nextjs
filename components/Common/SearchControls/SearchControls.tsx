"use client";

import RatingChipFilter from "@/components/Product/RatingFilter";
import SearchBar from "@/components/SearchBar/SearchBar";

interface SearchControlsProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onClear: () => void;
  hasFilters: boolean;
  placeholder?: string;
  rating: number;
  onRatingChange: (rating: number | null) => void;
}

export default function SearchControls({
  searchQuery,
  onSearch,
  onClear,
  hasFilters,
  placeholder = "Search...",
  rating,
  onRatingChange,
}: SearchControlsProps) {
  return (
    <div className="w-full flex flex-col gap-3 sm:gap-4">

      <div
        className="
          flex flex-wrap sm:flex-nowrap
          items-center gap-2 sm:gap-3
        "
      >
        <div className="flex-1 min-w-[200px]">
          <SearchBar
            onSearch={onSearch}
            placeholder={placeholder}
            value={searchQuery}
          />
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <RatingChipFilter
            initialRating={rating}
            onSelect={onRatingChange}
          />
        </div>

        {/* {hasFilters && (
          <button
            onClick={onClear}
            className="
              text-xs sm:text-sm 
              text-[#8E8B8B] hover:text-[#0E2839]
              underline underline-offset-4
              transition
              ml-auto
            "
          >
            Reset
          </button>
        )} */}
      </div>
    </div>
  );
}
