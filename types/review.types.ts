import { Product } from "@/types/product.types";

export interface ProductReviewValues {
  //productId?: number ; 
  productTitle?: string; 
  rating?: number;
  reviewText?: string;
  date?: string;
}

export interface ProductReviewFormProps {
  product: Product;
}


