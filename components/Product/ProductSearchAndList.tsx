"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchControls from "@/components/Common/SearchControls/SearchControls";
import CategoryButtons from "@/components/Common/CategoryButtons/CategoryButtons";
import ProductList from "@/components/Product/ProductList";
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
}

export default function ProductSearchAndList({
  initialProducts,
  strapiUrl,
  categories,
  initialSearch = "",
  initialCategory = "",
}: ProductSearchAndListProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory || null
  );

  const router = useRouter();

  const updateURL = (
    query?: string,
    category?: string | null
  ) => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (category) params.set("category", category);
    router.push(`/products?${params.toString()}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateURL(query, selectedCategory);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    updateURL(searchQuery, category);
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    router.push("/products");
  };

  const hasFilters = !!(searchQuery || selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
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

      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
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
        <p className="text-center text-gray-600 mt-10">
          No products found for current filters.
        </p>
      )}
    </div>
  );
}
