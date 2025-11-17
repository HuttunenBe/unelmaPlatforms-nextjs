"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchControls from "@/components/Common/SearchControls/SearchControls";
import CategoryButtons from "@/components/Common/CategoryButtons/CategoryButtons";
import ProductList from "@/components/Product/ProductList";
import PriceFilter from "./PriceFilter/PriceFilter";
import RatingFilter from "./RatingFilter";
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
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory || null
  );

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
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10 md:py-12">
      <div
        className="
          mb-8
          px-4 py-4 sm:px-6 sm:py-5
        "
      >
        <div className="space-y-4 sm:space-y-5">
          <SearchControls
            searchQuery={searchQuery}
            onSearch={handleSearch}
            onClear={handleClear}
            hasFilters={hasFilters}
            placeholder="Search products..."
            entityLabel="products"
          />

          <CategoryButtons
            title="Shop by Category"
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
            allLabel="All Products"
          />

          <PriceFilter
            defaultMin={minPrice}
            defaultMax={maxPrice}
            sliderMax={maxValue}
            onApply={handlePriceApply}
          />

          <RatingFilter
            initialRating={selectedRating}
            onSelect={handleRatingSelect}
          />
        </div>
      </div>

      <h1 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-white drop-shadow-md">
        Products
      </h1>

      {initialProducts.length > 0 ? (
        <ProductList
          initialProducts={initialProducts}
          strapiUrl={strapiUrl}
          categories={categories}
          initialCategory={initialCategory}
        />
      ) : (
        <p className="text-center text-gray-200 mt-10">
          No products found for current filters.
        </p>
      )}
    </div>
  );
}
