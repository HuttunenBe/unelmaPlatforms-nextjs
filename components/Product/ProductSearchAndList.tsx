"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import SearchControls from "@/components/Common/SearchControls/SearchControls";
import CategoryButtons from "@/components/Common/CategoryButtons/CategoryButtons";
import ProductList from "@/components/Product/ProductList";

import PriceDropdown from "./PriceDropdown";
import { ProductCategory, Product } from "@/types/product.types";

interface ProductSearchAndListProps {
  initialProducts: Product[];
  strapiUrl: string;
  categories: ProductCategory[];
  initialSearch?: string;
  initialCategory?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialMinRating?: number;
  maxValue: number;
}

export default function ProductSearchAndList({
  initialProducts,
  strapiUrl,
  categories,
  initialSearch = "",
  initialCategory = "",
  initialMinPrice,
  initialMaxPrice,
  initialMinRating = 0,
  maxValue,
}: ProductSearchAndListProps) {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(initialCategory || null);

  const [minPrice, setMinPrice] = useState(initialMinPrice ?? 0);
  const [maxPrice, setMaxPrice] = useState(
    initialMaxPrice !== undefined ? initialMaxPrice : maxValue
  );

  const [selectedRating, setSelectedRating] = useState(initialMinRating);

  const updateURL = (
    query?: string,
    category?: string | null,
    min?: number,
    max?: number,
    rating?: number
  ) => {
    const params = new URLSearchParams();

    if (query) params.set("search", query);
    if (category) params.set("category", category);
    if (min != null) params.set("minPrice", String(min));
    if (max != null) params.set("maxPrice", String(max));
    if (rating && rating > 0) params.set("minRating", String(rating));

    router.push(`/products?${params.toString()}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateURL(query, selectedCategory, minPrice, maxPrice, selectedRating);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    updateURL(searchQuery, category, minPrice, maxPrice, selectedRating);
  };

  const handlePriceApply = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
    updateURL(searchQuery, selectedCategory, min, max, selectedRating);
  };

  const handleRatingSelect = (rating: number | null) => {
    const newRating = rating ?? 0;
    setSelectedRating(newRating);
    updateURL(searchQuery, selectedCategory, minPrice, maxPrice, newRating);
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setMinPrice(0);
    setMaxPrice(maxValue);
    setSelectedRating(0);
    router.push("/products");
  };

  const hasFilters =
    !!searchQuery ||
    !!selectedCategory ||
    minPrice > 0 ||
    maxPrice < maxValue ||
    selectedRating > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 md:py-12">

      <div className="mb-8 p-4 sm:p-5 space-y-4">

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
              hasFilters={hasFilters}
              placeholder="Search products..."
              rating={selectedRating}
              onRatingChange={handleRatingSelect}
            />
          </div>

          <PriceDropdown
            minPrice={minPrice}
            maxPrice={maxPrice}
            sliderMax={maxValue}
            onApplyPrice={handlePriceApply}
            onClearAll={handleClear}
          />
        </div>

        <CategoryButtons
          title="Shop by Category"
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={handleCategorySelect}
          allLabel="All Products"
          showTitle={false}
        />
      </div>

      {initialProducts.length > 0 ? (
        <ProductList
          initialProducts={initialProducts}
          strapiUrl={strapiUrl}
          categories={categories}
          initialCategory={initialCategory}
        />
      ) : (
        <p className="text-center text-color-primary-shade-70 mt-10">
          No products found for current filters.
        </p>
      )}
    </div>
  );
}
