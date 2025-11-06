"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BlogSearchControls from "./BlogSearchControls";
import BlogPostCard from "./BlogPostCard";
import BlogCategoryButtons from "@/components/BlogPage/Categorization/BlogCategoryButtons";
import { BlogSearchAndListProps } from "@/types/blog.types";

export default function BlogSearchAndList({
  initialBlogs,
  strapiUrl,
  initialSearch = "",
  categories,
  initialCategory = "",
  initialTag = "",
}: BlogSearchAndListProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory || null
  );
  const [selectedTag, setSelectedTag] = useState<string | null>(
    initialTag || null
  );
  const router = useRouter();

  const updateURL = (
    query?: string,
    category?: string | null,
    tag?: string | null
  ) => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    router.push(`/blog?${params.toString()}`);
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

  const handleBackToAll = () => {
    setSelectedTag(null);
    router.push("/blog");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <BlogSearchControls
        searchQuery={searchQuery}
        onSearch={handleSearch}
        onClear={handleClear}
        hasFilters={!!(searchQuery || selectedCategory)}
        selectedTag={selectedTag}
        onBackToAll={handleBackToAll}
      />

      {!selectedTag && (
        <BlogCategoryButtons
          categories={categories}
          selectedCategory={selectedCategory}
          setType={handleCategorySelect}
        />
      )}

      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
        {selectedTag ? "Blog" : "Blog"}
      </h1>

      {initialBlogs.length > 0 ? (
        <div className="space-y-8">
          {initialBlogs.map((b) => (
            <BlogPostCard key={b.id} post={b} strapiUrl={strapiUrl} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 mt-10">
          No blogs found for current filters.
        </p>
      )}
    </div>
  );
}
