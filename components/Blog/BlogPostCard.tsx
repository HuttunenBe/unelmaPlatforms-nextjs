"use client";

import Image from "next/image";
import Link from "next/link";
import { Blog } from "@/types/blog.types";
import { CalendarIcon, UserIcon, TagIcon } from "@heroicons/react/24/outline";
import { useTranslations } from "next-intl";

export default function BlogPostCard({
  post,
  strapiUrl,
}: {
  post: Blog;
  strapiUrl: string;
}) {
  const imageUrl = post.image?.url
    ? `${strapiUrl}${post.image.url}`
    : "/blog_placeholder.jpg";


    const t = useTranslations('BlogPostCard');

  return (
    <div
      className="
        group relative
        bg-white backdrop-blur-sm
        rounded-2xl border border-gray-200
        p-6 shadow-sm 
        transition-all duration-300
        hover:shadow-lg hover:-translate-y-1
      "
    >
      {post.image?.url && (
        <Link href={`/blog/${post.slug}`}>
          <div className="mb-5 overflow-hidden rounded-xl">
            <Image
              src={imageUrl}
              alt={post.title}
              width={1200}
              height={700}
              unoptimized
              className="
                w-full h-56 sm:h-64 object-cover 
                transition-transform duration-500
                group-hover:scale-[1.04]
              "
            />
          </div>
        </Link>
      )}

      <Link href={`/blog/${post.slug}`}>
        <h2
          className="
            text-xl sm:text-2xl font-semibold 
            text-[#0E2839]
            mb-3 
            leading-snug
            group-hover:underline underline-offset-4
          "
        >
          {post.title}
        </h2>
      </Link>

      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-600 mb-4">

        <span className="flex items-center gap-1 opacity-90">
          <UserIcon className="w-4 h-4 text-gray-500" />
          {post.author?.name || "Unknown Author"}
        </span>

        {post.category?.name && (
          <span className="flex items-center gap-1 opacity-90">
            <TagIcon className="w-4 h-4 text-gray-500" />
            {post.category.name}
          </span>
        )}

        {post.publishedAt && (
          <span className="flex items-center gap-1 opacity-90">
            <CalendarIcon className="w-4 h-4 text-gray-500" />
            {new Date(post.publishedAt).toLocaleDateString()}
          </span>
        )}
      </div>

      <p className="text-gray-700/90 leading-relaxed mb-5 line-clamp-3">
        {post.excerpt}
      </p>

      <Link
        href={`/blog/${post.slug}`}
        className="
          inline-block text-[#0E2839] font-medium text-sm
          hover:underline underline-offset-4
        "
      >
       {t('readMore')}→
      </Link>
    </div>
  );
}
