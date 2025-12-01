import { Product } from "@/types/product.types";

export interface ProductReviewValues {
  productId?: number ; 
  title?: string; 
  rating?: number;
  review?: string;
  date?: string;
  productDocumentId?: string;
  slug?: string;
}

export interface ProductReviewFormProps {
  product: Product;
}

export type Review = {
  id: number,
  documentId: string,
  title: string,
  rating: number,
  review: string,
  date: string,
  createdAt: string,
  updatedAt: string,
  publishedAt: string,
  product: {
    id: number
  }
}
