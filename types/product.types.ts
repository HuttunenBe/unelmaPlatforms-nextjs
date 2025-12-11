import { Review } from './review.types';

export interface ProductCategory {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Product {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating?: number | null;
  SKU: string;
  additionalInfo?: string;
  tags?: 'new' | 'popular' | null;
  image?: { url: string; alternativeText?: string };
  product_category?: ProductCategory | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  reviews: Review[];
}
