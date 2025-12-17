import { ProductReviewValues } from '@/types/review.types';

export function validateProductReview(
  reviewData: ProductReviewValues,
): string | null {
  //const productId = reviewData.productId
  //const productTitle = (reviewData.productTitle || '').trim();
  const rating = reviewData.rating;
  const review = (reviewData.review || '').trim();

  if (!rating || rating < 1 || rating > 5) {
    return 'validation.ratingRequired';
  }

  if (!review) {
    return 'validation.reviewRequired';
  }

  return null;
}
