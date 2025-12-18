import { Product } from '@/types/product.types';

export interface ProductReviewValues {
  productId?: string
  rating?: number;
  review?: string;
  date?: string;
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
  },
  users_permissions_user: {
    id: number,
    email: string,
    username: string;
    avatar: {
      url: string;
    }
  }
}
