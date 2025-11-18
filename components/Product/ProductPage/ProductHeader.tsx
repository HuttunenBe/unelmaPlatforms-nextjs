import { Product } from "@/types/product.types";
import Image from "next/image";

export default function ProductHeader({ product }: { product: Product }) {
  const imageUrl = product.image?.url
    ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${product.image.url}`
    : "/product_placeholder.jpg";

  const imageAlt =
    product.image?.alternativeText || product.title || "Product image";

  return (
    <section className="flex flex-col md:flex-row gap-10 mb-16">
      <div className="md:w-1/2">
        <Image
          src={imageUrl}
          alt={imageAlt}
          width={800}
          height={800}
          unoptimized
          className="rounded-2xl shadow-lg w-full h-auto object-cover"
        />
      </div>

      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {product.title}
        </h1>

        {product.shortDescription && (
          <p className="text-gray-600 leading-relaxed mb-6 text-lg">
            {product.shortDescription}
          </p>
        )}

        <p className="text-3xl font-semibold text-blue-700 mb-6">
          {product.price ? `$${product.price}` : "Price not available"}
        </p>

        <form action="#" method="POST">
          <button
            type="submit"
            className="px-8 py-4 rounded-full bg-blue-600 text-white font-semibold text-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform"
          >
            Add to Cart
          </button>
        </form>
      </div>
    </section>
  );
}
