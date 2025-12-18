'use client';

import { Product, ProductCategory } from '@/types/product.types';
import ProductCard from './ProductCard';
import { useTranslations } from 'next-intl';

interface ProductListProps {
  initialProducts: Product[];
  strapiUrl: string;
  categories: ProductCategory[];
  initialCategory?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialMinRating?: number;
}

export default function ProductList({
  initialProducts,
  strapiUrl,
}: ProductListProps) {
  const t = useTranslations('Products');

  if (!initialProducts || initialProducts.length === 0) {
    return <p className="text-gray-200 text-center mt-10">{t('noProducts')}</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-x-8 gap-y-34 mt-6 mb-40">
      {initialProducts.map(product => (
        <div
          key={product.id}
          className="w-full max-w-md [@media(max-width:1441px)]:[max-width:22rem]"
        >
          <ProductCard product={product} strapiUrl={strapiUrl} />
        </div>
      ))}
    </div>
  );
}
