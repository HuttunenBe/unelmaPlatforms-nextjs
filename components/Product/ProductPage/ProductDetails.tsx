'use client';

import { Product } from '@/types/product.types';
import { useTranslations } from 'next-intl';

export default function ProductDetails({ product }: { product: Product }) {
  const t = useTranslations('ProductDetails');

  return (
    <section className="border-t border-gray-200 pt-12">
      {product.description && (
        <div className="prose prose-gray max-w-none mb-12">
          <p className="text-gray-700 whitespace-pre-line leading-relaxed text-sm md:text-lg px-4">
            {product.description}
          </p>
        </div>
      )}

      {product.additionalInfo && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 className="text-sm md:text-lg text-center font-semibold mb-3 text-gray-800">
            {t('additionalInfoTitle')}
          </h3>
          <p className="text-gray-700 text-center text-sm md:text-bg">
            {product.additionalInfo}
          </p>
        </div>
      )}
    </section>
  );
}
