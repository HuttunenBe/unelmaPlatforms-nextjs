export interface ProductReviewValues {
  productId?: { id: number }; // relation object
  rating?: number;
  reviewText?: string;
  date?: string;
}

export interface ProductReviewFormProps {
  productId: number;
}
