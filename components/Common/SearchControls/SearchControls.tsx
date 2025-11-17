"use client";

import SearchBar from "@/components/SearchBar/SearchBar";

interface SearchControlsProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onClear: () => void;
  hasFilters: boolean;
  placeholder?: string;
  entityLabel?: string;
}

export default function SearchControls({
  searchQuery,
  onSearch,
  onClear,
  hasFilters,
  placeholder = "Search...",
}: SearchControlsProps) {
  return (
    <div className="flex items-center gap-3 mb-6">

      <SearchBar
        onSearch={onSearch}
        placeholder={placeholder}
        value={searchQuery}
      />

      {hasFilters && (
        <button
          onClick={onClear}
          className="
            text-sm font-medium 
            text-white
            cursor-pointer
          "
        >
          Reset filters
        </button>
      )}
    </div>
  );
}
