import { Product } from "@/types/product.types";
import ProductReviewForm from "./ProductReviewForm";
import ReviewList from "./ReviewList";
import { Review } from "@/types/review.types";

export default function ProductReviewSection({
  reviews,
  product,
  purchaseInfo,
}: {
  reviews: Review[],
  product: Product;
  purchaseInfo: { hasPurchased: boolean; purchaseDate?: Date };
}) {
  const { hasPurchased, purchaseDate } = purchaseInfo;

  return (
    <section className="mt-20 border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Customer Reviews
      </h2>

      {product.rating ? (
        <p className="text-yellow-500 text-lg font-medium">
          ⭐ {product.rating}/5
        </p>
      ) : (
        <p className="text-gray-500">No reviews yet.</p>
      )}

      <ReviewList reviews={reviews} />


      {hasPurchased ? (
        <>
          <div className="mb-6 bg-primary/10 border border-primary/20 p-4 rounded-xl text-primary-shade-70">
            {purchaseDate ? (
              <p>
                You purchased this product on{" "}
                <strong>
                  {purchaseDate.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </strong>
                . We&apos;d love to hear your thoughts!
              </p>
            ) : (
              <p>You purchased this product. Please share your thoughts!</p>
            )}
          </div>

          <ProductReviewForm productId={product.documentId} />
        </>
      ) : (
        <p className="text-gray-500 mb-6">
          You need to purchase this product to leave a review.
        </p>
      )}
    </section>
  );
}
