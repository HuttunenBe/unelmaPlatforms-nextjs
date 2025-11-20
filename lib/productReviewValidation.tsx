import { ProductReviewValues } from '@/types/review.types';

export function validateProductReview(
  reviewData: ProductReviewValues,
): string | null {
 
  //const productId = reviewData.productId
  const rating = reviewData.rating;
  const reviewText = (reviewData.reviewText || '').trim();


  return null;
}