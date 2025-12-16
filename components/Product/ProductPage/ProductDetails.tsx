'use client';

import { Product } from '@/types/product.types';
import { useTranslations } from 'next-intl';

export default function ProductDetails({ product }: { product: Product }) {
  const t = useTranslations('ProductDetails');

  return (
    <section className="border-t border-gray-200 pt-12">
      {product.description && (
        <div className="prose prose-gray max-w-none mb-12">
          <p className="text-gray-700 whitespace-pre-line leading-relaxed text-lg">
            {product.description}
          </p>
        </div>
      )}

      {product.additionalInfo && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">
            {t('additionalInfoTitle')}
          </h3>
          <p className="text-gray-700">{product.additionalInfo}</p>
        </div>
      )}
    </section>
  );
}
