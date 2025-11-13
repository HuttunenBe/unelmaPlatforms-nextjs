"use client";

import SearchBar from "@/components/SearchBar/SearchBar";

interface BlogSearchControlsProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onClear: () => void;
  hasFilters: boolean;
  selectedTag?: string | null;
  onBackToAll?: () => void;
}

export default function BlogSearchControls({
  searchQuery,
  onSearch,
  onClear,
  hasFilters,
  selectedTag,
  onBackToAll,
}: BlogSearchControlsProps) {
  if (selectedTag) {
    return (
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-3 text-gray-800">
          Blogs for tag: <span className="text-blue-600">{selectedTag}</span>
        </h1>
        {onBackToAll && (
          <button
            onClick={onBackToAll}
            className="text-blue-700 underline hover:text-blue-800 transition text-sm cursor-pointer"
          >
            ← Back to all blogs
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 mb-6">
      <SearchBar
        onSearch={onSearch}
        placeholder="Search blogs..."
        value={searchQuery}
      />
      {hasFilters && (
        <button
          onClick={onClear}
          className="text-sm underline cursor-pointer"
        >
          Clear
        </button>
      )}
    </div>
  );
}

