"use client";

import RatingChipFilter from "@/components/Product/RatingFilter";
import SearchBar from "@/components/SearchBar/SearchBar";

interface SearchControlsProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onClear: () => void;
  showRating?: boolean;
  placeholder?: string;
  rating: number;
  onRatingChange: (rating: number | null) => void;
}

export default function SearchControls({
  searchQuery,
  onSearch,
  showRating = false,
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

        {showRating && <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <RatingChipFilter
            initialRating={rating}
            onSelect={onRatingChange}
          />
        </div>}
      </div>
    </div>
  );
}
