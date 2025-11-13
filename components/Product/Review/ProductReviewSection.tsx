import { Product } from "@/types/product.types";
import ProductReviewForm from "./ProductReviewForm";

export default function ProductReviewSection({ product }: { product: Product }) {
  return (
    <section className="mt-20 border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Customer Reviews
      </h2>

      {product.rating ? (
        <p className="text-yellow-500 mb-6 text-lg font-medium">
          ⭐ {product.rating}/5
        </p>
      ) : (
        <p className="text-gray-500 mb-6">No reviews yet.</p>
      )}

      <ProductReviewForm productId={product.id} />
    </section>
  );
}
