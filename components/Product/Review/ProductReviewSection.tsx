'use client';

import { useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { Product } from '@/types/product.types';
import ProductReviewForm from './ProductReviewForm';
import ReviewList from './ReviewList';
import { Review } from '@/types/review.types';
import ReviewModal from './ReviewModal';
import { BiEdit } from 'react-icons/bi';

export default function ProductReviewSection({
  reviews,
  product,
  purchaseInfo,
  existingReviewInfo,
}: {
  reviews: Review[];
  product: Product;
  purchaseInfo: { hasPurchased: boolean; purchaseDate?: Date };
  existingReviewInfo: { hasReviewed: boolean; existingReview?: Review };
}) {
  const { hasPurchased, purchaseDate } = purchaseInfo;
  const { hasReviewed, existingReview } = existingReviewInfo;

  const [editOpen, setEditOpen] = useState(false);

  return (
    <section className="mt-10 border-t border-gray-200 pt-12">
      {hasReviewed && (
        <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 p-4 rounded-lg text-primary-shade-70 mb-6">
          <p className="font-medium">You already reviewed this product.</p>
          <button
            onClick={() => setEditOpen(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-white hover:bg-[#1d6184] transition cursor-pointer"
          >
            <BiEdit className="w-5 h-5" />
            Edit Review
          </button>
        </div>
      )}

      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Customer Reviews
      </h2>

      {product.rating ? (
        <div
          className="
            inline-flex items-center gap-2
            px-4 py-2
            rounded-lg
            bg-white/70 
            shadow-[0_8px_30px_rgba(0,0,0,0.06)]
            border border-white-shade-30
            text-primary-shade-70 font-semibold
          "
        >
          <StarIcon className="w-6 h-6 text-yellow-400" />
          <span>{product.rating}/5</span>
        </div>
      ) : (
        <p className="text-gray-500">No reviews yet.</p>
      )}

      <ReviewList reviews={reviews} />

      {hasPurchased ? (
        <>
          {!hasReviewed && (
            <>
              <div className="my-6 bg-primary/10 border border-primary/20 p-4 rounded-xl text-primary-shade-70">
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
                    . We’d love to hear your thoughts!
                  </p>
                ) : (
                  <p>You purchased this product. Please share your thoughts!</p>
                )}
              </div>

              <ProductReviewForm productId={product.documentId} />
            </>
          )}

          {hasReviewed && (
            <ReviewModal
              review={existingReview}
              isOpen={editOpen}
              onClose={() => setEditOpen(false)}
              productId={product.documentId}
            />
          )}
        </>
      ) : (
        <p className="text-gray-500 my-6">
          You need to purchase this product to leave a review.
        </p>
      )}
    </section>
  );
}
