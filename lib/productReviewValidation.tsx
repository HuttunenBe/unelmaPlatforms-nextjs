import { ProductReviewValues } from '@/types/review.types';

export function validateProductReview(
  reviewData: ProductReviewValues,
): string | null {
  const productId = reviewData.productId;
  const rating = reviewData.rating;
  const reviewText = (reviewData.reviewText || '').trim();

  if (!productId || productId <= 0) {
    return 'Invalid product id.';
  }

  if (!rating || rating < 1 || rating > 5) {
    return 'Please select rating between 1 and 5.';
  }

  return null;
}
