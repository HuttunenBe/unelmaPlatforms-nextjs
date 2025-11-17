"use client";
import { Product, ProductCategory } from "@/types/product.types";
import ProductCard from "./ProductCard";

interface ProductListProps {
  initialProducts: Product[];
  strapiUrl: string;
  categories: ProductCategory[];
  initialCategory?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialMinRating?: number;
}

export default function ProductList({
  initialProducts,
  strapiUrl,
}: ProductListProps) {
  if (!initialProducts || initialProducts.length === 0) {
    return (
      <p className="text-gray-600 text-center col-span-full">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {initialProducts.map((product) => (
        <ProductCard key={product.id} product={product} strapiUrl={strapiUrl} />
      ))}
    </div>
  );
}
