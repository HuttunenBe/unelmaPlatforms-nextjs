import { ProductReviewValues } from '@/types/review.types';

export function validateProductReview(
  reviewData: ProductReviewValues,
): string | null {
  //const productId = reviewData.productId
  //const productTitle = (reviewData.productTitle || '').trim();
  const rating = reviewData.rating;
  const reviewText = (reviewData.reviewText || '').trim();

  if (!rating || rating < 1 || rating > 5) return 'Rating nessessary';
  if (!reviewText) return 'Please write a review.';

  return null;
}
