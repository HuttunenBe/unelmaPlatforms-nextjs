"use client";

import { BlogTagsProps } from "@/types/blog.types";
import Link from "next/link";
import { useLocale } from "next-intl";

export default function BlogTags({ tags = [], className = "" }: BlogTagsProps) {
  const locale = useLocale();

  if (!tags || tags.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <Link
          key={tag.id}
          href={`/${locale}/blog?tag=${encodeURIComponent(tag.slug)}`}
          className="
            px-3 py-1 text-sm rounded-xl 
            bg-linear-to-r from-primary/20 to-primary-shade-20/20
            text-primary-shade-70
            font-medium
            hover:from-primary/30 hover:to-primary-shade-20/30
            shadow-sm
            transition-all duration-200
          "
        >
          #{tag.name}
        </Link>
      ))}
    </div>
  );
}
