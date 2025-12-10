"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {useLocale, useTranslations} from "next-intl";

import SearchControls from "@/components/Common/SearchControls/SearchControls";
import CategoryButtons from "@/components/Common/CategoryButtons/CategoryButtons";
import BlogPostCard from "./BlogPostCard";
import BlogTagHeader from "./Tags/BlogTagHeader";

import {BlogSearchAndListProps} from "@/types/blog.types";

export default function BlogSearchAndList({
  initialBlogs,
  strapiUrl,
  initialSearch = "",
  categories,
  initialCategory = "",
  initialTag = "",
}: BlogSearchAndListProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Blogs");

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(initialCategory || null);
  const [selectedTag, setSelectedTag] =
    useState<string | null>(initialTag || null);

  const updateURL = (
    query?: string,
    category?: string | null,
    tag?: string | null
  ) => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);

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
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedTag(null);
    router.push(`/${locale}/blog`);
  };

  const hasFilters =
    !!searchQuery || !!selectedCategory || !!selectedTag;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      {selectedTag && (
        <BlogTagHeader selectedTag={selectedTag} onBackToAll={handleClear} />
      )}

      <div className="mb-10 p-4 sm:p-5 space-y-5">
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3 sm:gap-4
          "
        >
          <div className="flex-1 min-w-[220px]">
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
          <CategoryButtons
            title={t("categoryTitle")}
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
            allLabel={t("allPostsLabel")}
            showTitle={false}
          />
        )}
      </div>

      {initialBlogs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {initialBlogs.map(post => (
            <BlogPostCard
              key={post.id}
              post={post}
              strapiUrl={strapiUrl}
            />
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
