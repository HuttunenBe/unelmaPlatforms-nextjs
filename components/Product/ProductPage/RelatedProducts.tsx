'use client';

import { useTranslations } from 'next-intl';

export default function RelatedProducts({
  currentProductId,
}: {
  currentProductId: number;
}) {
  const t = useTranslations('RelatedProducts');

  const related = [
    { id: 1, title: 'Product 1', price: 0, slug: 'some-slug' },
    { id: 2, title: 'Product 2', price: 0, slug: 'some-slug' },
    { id: 3, title: 'Product 3', price: 0, slug: 'some-slug' },
  ];

  // hardcoded for now, later will fetch related products from backend
  return (
    <section className="mt-20 border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
        {t('title')}
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {related.map(p => (
          <div
            key={p.id}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="font-semibold text-gray-800 mb-2">{p.title}</h3>

            <p className="text-blue-600 font-medium mb-3">
              {p.price ? `€${p.price}` : t('free')}
            </p>

            <a
              href={`/products/${p.slug}`}
              className="text-sm text-blue-600 hover:underline"
            >
              {t('viewProduct')}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
