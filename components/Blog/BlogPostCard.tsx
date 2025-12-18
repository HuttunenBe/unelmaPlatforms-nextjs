'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Blog } from '@/types/blog.types';
import { UserIcon, TagIcon } from '@heroicons/react/24/outline';
import { useTranslations, useLocale } from 'next-intl';

export default function BlogPostCard({
  post,
}: {
  post: Blog;
  strapiUrl: string;
}) {
  const imageUrl = post.image?.url && !post.image.url.startsWith("/")
    ? `${post.image.url}`
    : '/blog_placeholder.webp';

  const t = useTranslations('Blogs');
  const locale = useLocale();

  const postHref = `/${locale}/blog/${post.slug}`;

  return (
    <div
      className="
        group relative
        bg-white
        transition-all duration-300
      "
    >
      {post.image?.url && (
        <Link href={postHref}>
          <div className="overflow-hidden">
            <Image
              src={imageUrl}
              alt={post.title}
              width={1200}
              height={700}
              unoptimized
              className="
                w-full aspect-[1.5/1] object-cover
                transition-transform duration-500
              "
            />
          </div>
        </Link>
      )}

      <div className="px-8 py-6 text-center">
        {post.publishedAt && (
          <p className="text-sm text-white-shade-70 mb-2">
            {new Date(post.publishedAt).toLocaleDateString(locale)}
          </p>
        )}

        <div className="flex justify-center flex-wrap gap-4 text-xs sm:text-sm text-white-shade-70 mb-4">
          <span className="flex items-center gap-1 opacity-90">
            <UserIcon className="w-4 h-4 text-white-shade-70" />
            {post.author?.name || t('unknownAuthor')}
          </span>

          {post.category?.name && (
            <span className="flex items-center gap-1 opacity-90">
              <TagIcon className="w-4 h-4 text-white-shade-70" />
              {post.category.name}
            </span>
          )}
        </div>

        {/* TITLE */}
        <Link href={postHref}>
          <h2
            className="
              text-2xl sm:text-3xl font-semibold 
              text-black
              mb-4 
              leading-snug
            "
          >
            {post.title}
          </h2>
        </Link>

        {/* EXCERPT */}
        <p className="text-black leading-relaxed mb-6 text-center max-w-xl mx-auto line-clamp-2">
          {post.excerpt}
        </p>

        {/* BUTTON */}
        <div className="flex justify-center">
          <Link
            href={postHref}
            className="
              inline-flex items-center justify-center
              px-6 py-2 rounded-md
              bg-primary text-white text-sm font-medium
              hover:bg-primary transition-colors
            "
          >
            {t('readMore')}
          </Link>
        </div>
      </div>
    </div>
  );
}
