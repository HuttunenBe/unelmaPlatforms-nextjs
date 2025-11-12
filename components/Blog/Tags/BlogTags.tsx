"use client";

import { BlogTagsProps } from "@/types/blog.types";
import Link from "next/link";

export default function BlogTags({ tags = [], className = "" }: BlogTagsProps) {
  if (!tags || tags.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <Link
          key={tag.id}
          href={`/blog?tag=${encodeURIComponent(tag.slug)}`}
          className="px-3 py-1 text-sm rounded-full bg-linear-to-r from-blue-100 to-purple-100 text-blue-700 hover:from-blue-200 hover:to-purple-200 transition"
        >
          #{tag.name}
        </Link>
      ))}
    </div>
  );
}
