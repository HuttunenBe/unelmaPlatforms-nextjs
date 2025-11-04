"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchBar from "@/components/SearchBar/SearchBar";
import Image from "next/image";
import Link from "next/link";
import BlogCategoryButtons from "../BlogPage/Categorization/BlogCategoryButtons";
import { BlogSearchAndListProps } from "@/types/blog.types";


export default function BlogSearchAndList({
  initialBlogs,
  strapiUrl,
  initialSearch = "",
  categories,
  initialCategory = "",
}: BlogSearchAndListProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory || null
  );
  const router = useRouter();

  const updateURL = (query?: string, category?: string | null) => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (category) params.set("category", category);
    router.push(`/blog?${params.toString()}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateURL(query, selectedCategory);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    updateURL(searchQuery, category);
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    router.push("/blog");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search blogs..."
          value={searchQuery}
        />
        {(searchQuery || selectedCategory) && (
          <button
            onClick={handleClear}
            className="text-sm underline cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      <BlogCategoryButtons
        categories={categories}
        selectedCategory={selectedCategory}
        setType={handleCategorySelect}
      />

      <h1 className="text-2xl font-semibold mb-6 text-gray-800">Blog</h1>

      {initialBlogs.length > 0 ? (
        <div className="space-y-8">
          {initialBlogs.map((b) => (
            <div key={b.id} className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-medium mb-2">{b.title}</h2>

              {b.image?.url && (
                <div className="mb-3">
                  <Image
                    width={600}
                    height={400}
                    alt={b.title}
                    src={`${strapiUrl}${b.image.url}`}
                    unoptimized
                    className="rounded-md w-full h-auto object-cover"
                  />
                </div>
              )}

              <p className="text-gray-700 mb-2">{b.excerpt}</p>

              <div className="text-sm text-gray-500 space-x-2 mb-3">
                <span>{b.author?.name || "Unknown Author"}</span>
                <span>{b.category?.name || "Uncategorized"}</span>
                <span>
                  {b.publishedAt
                    ? new Date(b.publishedAt).toLocaleDateString()
                    : "Unknown date"}
                </span>
              </div>

              <Link
                href={`/blog/${b.slug}`}
                className="text-blue-600 hover:underline text-sm"
              >
                Read more →
              </Link>
            </div>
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

