import { Product } from "@/types/product.types";

export interface ProductReviewValues {
  productId?: number ; 
  title?: string; 
  rating?: number;
  review?: string;
  date?: string;
}

export interface ProductReviewFormProps {
  product: Product;
}


