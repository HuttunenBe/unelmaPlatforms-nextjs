'use client';

import RatingChipFilter from '@/components/Product/RatingFilter';
import SearchBar from '@/components/SearchBar/SearchBar';
import { useTranslations } from 'next-intl';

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
  onClear,
  showRating = false,
  placeholder,
  rating,
  onRatingChange,
}: SearchControlsProps) {
  const t = useTranslations('SearchControls');

  return (
    <div className="w-full flex flex-col gap-3 sm:gap-4">
      {/* SEARCH BAR ROW */}
      <div className="w-full">
        <SearchBar
          onSearch={onSearch}
          placeholder={placeholder ?? t('searchPlaceholder')}
          value={searchQuery}
        />
      </div>

      {/* RATING ROW */}
      {showRating && (
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            className="text-sm text-gray-700 underline-offset-2 hover:underline"
            onClick={() => onRatingChange(null)}
          >
            {t('anyRating')}
          </button>

          <RatingChipFilter
            initialRating={rating}
            onSelect={onRatingChange}
          />
        </div>
      )}
    </div>
  );
}
