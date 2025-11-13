"use client";
import { Product } from "@/types/product.types";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  strapiUrl: string;
}

export default function ProductCard({ product, strapiUrl }: ProductCardProps) {
  const imageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `${strapiUrl}${product.image}`
    : "/product_placeholder.jpg";

  return (
    <div className="border rounded-2xl shadow-md p-4 bg-white flex flex-col justify-between hover:shadow-lg transition-shadow duration-200">
      <div className="relative w-full aspect-4/3 mb-4 bg-gray-50 rounded-lg overflow-hidden">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className="object-contain p-2"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
      <p className="text-sm text-gray-600 mb-3 line-clamp-3">
        {product.shortDescription ?? ""}
      </p>

      <div className="mt-auto">
        <p className="text-sm font-bold text-gray-800 mb-1">${product.price}</p>
        <p className="text-sm text-yellow-500 mb-2">
          ⭐ {product.rating ?? "No rating"}
        </p>

        {product.product_category && (
          <p className="text-xs text-gray-500 mb-1">
            Category: {product.product_category.name}
          </p>
        )}

        <a
          href={`/products/${product.slug}`}
          className="text-blue-600 font-medium hover:underline"
        >
          View Details →
        </a>
      </div>
    </div>
  );
}
