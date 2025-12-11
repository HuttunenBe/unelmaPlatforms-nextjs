"use client";

import SearchBar from "@/components/SearchBar/SearchBar";
import {useTranslations} from "next-intl";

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
  const t = useTranslations("Blogs");

  if (selectedTag) {
    return (
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-3 text-gray-800">
          {t("tagHeaderTitleSimple", {tag: selectedTag})}
        </h1>
        {onBackToAll && (
          <button
            onClick={onBackToAll}
            className="text-blue-700 underline hover:text-blue-800 transition text-sm cursor-pointer"
          >
            {t("tagHeaderBack")}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 mb-6">
      <SearchBar
        onSearch={onSearch}
        placeholder={t("searchBlogsPlaceholder")}
        value={searchQuery}
      />
      {hasFilters && (
        <button
          onClick={onClear}
          className="text-sm underline cursor-pointer"
        >
          {t("clearFilters")}
        </button>
      )}
    </div>
  );
}
