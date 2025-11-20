"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import SearchControls from "@/components/Common/SearchControls/SearchControls";
import CategoryButtons from "@/components/Common/CategoryButtons/CategoryButtons";
import BlogPostCard from "./BlogPostCard";
import BlogTagHeader from "./Tags/BlogTagHeader";

import { BlogSearchAndListProps } from "@/types/blog.types";

export default function BlogSearchAndList({
  initialBlogs,
  strapiUrl,
  initialSearch = "",
  categories,
  initialCategory = "",
  initialTag = "",
}: BlogSearchAndListProps) {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(initialCategory || null);
  const [selectedTag, setSelectedTag] =
    useState<string | null>(initialTag || null);

  const updateURL = (
    query?: string,
    category?: string | null,
    tag?: string | null
  ) => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);

    router.push(`/blog?${params}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateURL(query, selectedCategory, selectedTag);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    updateURL(searchQuery, category, selectedTag);
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedTag(null);
    router.push("/blog");
  };

  const hasFilters =
    !!searchQuery || !!selectedCategory || !!selectedTag;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">

      {selectedTag && (
        <BlogTagHeader selectedTag={selectedTag} onBackToAll={handleClear} />
      )}

      <div className="mb-10 p-4 sm:p-5 space-y-5">

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3 sm:gap-4
          "
        >
          <div className="flex-1 min-w-[220px]">
            <SearchControls
              searchQuery={searchQuery}
              onSearch={handleSearch}
              onClear={handleClear}
              hasFilters={hasFilters}
              placeholder="Search blog posts..."
              rating={0}
              onRatingChange={() => {}}
            />
          </div>
        </div>

        {!selectedTag && (
          <CategoryButtons
            title="Browse by Category"
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
            allLabel="All Posts"
            showTitle={false}
          />
        )}
      </div>

      {initialBlogs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {initialBlogs.map((post) => (
            <BlogPostCard
              key={post.id}
              post={post}
              strapiUrl={strapiUrl}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-color-primary-shade-70 mt-12">
          No blog posts found for current filters.
        </p>
      )}
    </div>
  );
}

