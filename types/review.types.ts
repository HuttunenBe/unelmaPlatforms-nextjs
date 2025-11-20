export interface ProductReviewValues {
  productId?: { id: number }; 
  rating?: number;
  reviewText?: string;
  date?: string;
}

export interface ProductReviewFormProps {
  productId: number;
}
