"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BlogPostCard from "./BlogPostCard";
import { BlogSearchAndListProps } from "@/types/blog.types";
import SearchControls from "@/components/Common/SearchControls/SearchControls";
import CategoryButtons from "@/components/Common/CategoryButtons/CategoryButtons";
import BlogTagHeader from "./Tags/BlogTagHeader";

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

  const hasFilters = !!(searchQuery || selectedCategory || selectedTag);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {selectedTag && (
        <BlogTagHeader
          selectedTag={selectedTag}
          onBackToAll={handleClear}
        />
      )}
      
      <SearchControls
        searchQuery={searchQuery}
        onSearch={handleSearch}
        onClear={handleClear}
        hasFilters={hasFilters}
        placeholder="Search blogs..."
        entityLabel="blogs"
      />

      {!selectedTag && (
        <CategoryButtons
          title="Browse Blogs by Category"
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={handleCategorySelect}
        />
      )}

      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
        Blog Posts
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
