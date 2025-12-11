'use client';

<<<<<<< HEAD
import { useState } from 'react';
import { useRouter } from 'next/navigation';
=======
import {useState} from "react";
import {useRouter} from "next/navigation";
import {useLocale, useTranslations} from "next-intl";
>>>>>>> bfab1c95673cc07d04ddd18aff523ea99b67d4b9

import SearchControls from '@/components/Common/SearchControls/SearchControls';
import CategoryButtons from '@/components/Common/CategoryButtons/CategoryButtons';
import BlogPostCard from './BlogPostCard';
import BlogTagHeader from './Tags/BlogTagHeader';

<<<<<<< HEAD
import { BlogSearchAndListProps } from '@/types/blog.types';
=======
import {BlogSearchAndListProps} from "@/types/blog.types";
>>>>>>> bfab1c95673cc07d04ddd18aff523ea99b67d4b9

export default function BlogSearchAndList({
  initialBlogs,
  strapiUrl,
  initialSearch = '',
  categories,
  initialCategory = '',
  initialTag = '',
}: BlogSearchAndListProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Blogs");

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory || null,
  );
  const [selectedTag, setSelectedTag] = useState<string | null>(
    initialTag || null,
  );

  const updateURL = (
    query?: string,
    category?: string | null,
    tag?: string | null,
  ) => {
    const params = new URLSearchParams();
    if (query) params.set('search', query);
    if (category) params.set('category', category);
    if (tag) params.set('tag', tag);

    const base = `/${locale}/blog`;
    const queryString = params.toString();

    router.push(queryString ? `${base}?${queryString}` : base);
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
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedTag(null);
<<<<<<< HEAD
    router.push('/blog');
=======
    router.push(`/${locale}/blog`);
>>>>>>> bfab1c95673cc07d04ddd18aff523ea99b67d4b9
  };

  const hasFilters = !!searchQuery || !!selectedCategory || !!selectedTag;

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8 sm:py-12">
      {selectedTag && (
        <BlogTagHeader selectedTag={selectedTag} onBackToAll={handleClear} />
      )}

      <div className="mb-10 p-4 sm:p-5 space-y-5">
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <SearchControls
              searchQuery={searchQuery}
              onSearch={handleSearch}
              onClear={handleClear}
              placeholder={t("searchPlaceholder")}
              rating={0}
              onRatingChange={() => {}}
            />
          </div>
        </div>

        {!selectedTag && (
          <div className="flex justify-center">
            <CategoryButtons
              title="Browse by Category"
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={handleCategorySelect}
              allLabel="All"
              showTitle={false}
            />
          </div>
        )}
      </div>

      {initialBlogs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-14">
          {initialBlogs.map(post => (
            <BlogPostCard key={post.id} post={post} strapiUrl={strapiUrl} />
          ))}
        </div>
      ) : (
        <p className="text-center text-color-primary-shade-70 mt-12">
          {hasFilters
            ? t("noPostsForFilters")
            : t("noPostsAtAll")}
        </p>
      )}
    </div>
  );
}
