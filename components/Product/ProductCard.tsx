"use client";

import { Product } from "@/types/product.types";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { addToCart } from "@/lib/features/cart/cartSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  strapiUrl: string;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = () => {
    const imageUrl = product?.image?.url
      ? `${process.env.NEXT_PUBLIC_STRAPI_URL}/${product.image.url}`
      : "/product_placeholder.png";

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: imageUrl,
      })
    );
  };

  const imageUrl = product?.image?.url ? `${process.env.NEXT_PUBLIC_STRAPI_URL}/${product?.image?.url}` : "/product_placeholder.png"


  return (
    <div className="rounded-2xl shadow-md p-5 bg-white flex flex-col transition hover:shadow-lg duration-200">
      <div className="relative w-full aspect-4/3 mb-4 bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className="object-contain p-3"
          sizes="(max-width: 768px) 100vw,
                 (max-width: 1200px) 50vw,
                 33vw"
        />
      </div>

      <h2 className="text-lg font-semibold text-(--primary-shade-70) mb-1">
        {product.title}
      </h2>

      <p className="text-sm text-gray-500 mb-3 line-clamp-3">
        {product.shortDescription ?? ""}
      </p>

    <div className="mt-auto space-y-2">
      <p className="text-base font-bold text-(--primary-shade-70)">
        ${product.price}
      </p>

      <p className="text-sm text-gray-600">
        ⭐ {product.rating ?? "No rating"}
      </p>

      {product.product_category && (
        <p className="text-xs text-gray-500">
          Category: {product.product_category.name}
        </p>
      )}

      <div className="flex flex-col gap-2 mt-3">
          <button
            onClick={handleAddToCart}
            className="
              w-full flex items-center justify-center gap-2
              rounded-lg bg-(--primary-shade-20) text-white font-medium
              px-4 py-2 transition 
              hover:bg-(--primary-shade-20)/90
              cursor-pointer
            "
          >
            <ShoppingCartIcon className="w-5 h-5" />
            Add to Cart
          </button>

          <ButtonLink
            href={`/products/${product.slug}`}
            variant="secondary"
            size="sm"
            className="
              w-full text-center
              text-(--primary-shade-70) hover:text-(--primary)
            "
          >
            View Details →
          </ButtonLink>
        </div>
      </div>

    </div>
  );
}

