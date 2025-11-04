"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchBar from "@/components/SearchBar/SearchBar";
import Image from "next/image";
import Link from "next/link";
import type { Blog } from "@/types/blog.types";

interface BlogSearchAndListProps {
  initialBlogs: Blog[];
  strapiUrl: string;
  initialSearch?: string;
}

export default function BlogSearchAndList({
  initialBlogs,
  strapiUrl,
  initialSearch = "",
}: BlogSearchAndListProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const router = useRouter();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() !== "") {
      router.push(`/blog?search=${encodeURIComponent(query)}`);
    } else {
      router.push("/blog");
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    router.push("/blog");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Search bar */}
      <div className="flex items-center gap-2 mb-6">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search blogs..."
          value={searchQuery}
        />

        {searchQuery && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Clear
          </button>
        )}
      </div>

      <h1 className="text-2xl font-semibold mb-6 text-gray-800">Blog</h1>

      {initialBlogs.length > 0 ? (
        <div className="space-y-8">
          {initialBlogs.map((b: Blog) => (
            <div
              key={b.id}
              className="border-b border-gray-200 pb-6 last:border-none"
            >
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
          {searchQuery
            ? `No blog posts found matching “${searchQuery}”.`
            : "No blog posts available yet."}
        </p>
      )}
    </div>
  );
}
