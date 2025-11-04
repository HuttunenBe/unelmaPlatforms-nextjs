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
    <div>
      <SearchBar
        onSearch={handleSearch}
        placeholder="Search blogs..."
        value={searchQuery}
      />

      {searchQuery && (
        <button type="button" onClick={handleClearSearch}>
          Clear search
        </button>
      )}

      <h1 style={{ marginTop: "1rem" }}>Blog</h1>

      {initialBlogs.length > 0 ? (
        initialBlogs.map((b: Blog) => (
          <div
            key={b.id}
            style={{
              borderBottom: "1px solid #ddd",
              paddingBottom: "1rem",
              marginBottom: "1rem",
            }}
          >
            <h2>{b.title}</h2>
            {b.image?.url && (
              <Image
                width={100}
                height={100}
                alt={b.title}
                src={`${strapiUrl}${b.image.url}`}
                unoptimized
              />
            )}
            <p>{b.excerpt}</p>
            <p>{b.author?.name}</p>
            <p>{b.category?.name}</p>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>
              Published:{" "}
              {b.publishedDate
                ? new Date(b.publishedDate).toLocaleDateString()
                : "Unknown"}
            </p>
            <Link href={`/blog/${b.slug}`}>Read more</Link>
          </div>
        ))
      ) : (
        <p>
          {searchQuery
            ? `No blog posts found matching “${searchQuery}”.`
            : "No blog posts available yet."}
        </p>
      )}
    </div>
  );
}
