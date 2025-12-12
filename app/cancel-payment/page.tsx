'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function CancelPaymentPage() {
  const t = useTranslations('Payments');

  return (
    <div className="max-w-3xl mx-auto px-6 py-28 pt-40 text-center">
      <h1 className="text-4xl font-bold text-primary-shade-70 mb-4">
        {t('cancelTitle')}
      </h1>

      <p className="text-primary-shade-20 mb-8 text-lg max-w-md mx-auto">
        {t('cancelDescription')}
      </p>

      <Link
        href="/cart"
        className="
          inline-block px-8 py-4 rounded-xl
          text-white font-semibold
          bg-primary hover:bg-primary-shade-20
          transition-transform duration-200
          hover:scale-[1.03]
        "
      >
        {t('tryAgain')}
      </Link>

      <p className="text-primary-shade-20 mt-6 text-sm">
        {t('supportNote')}
      </p>
    </div>
  );
}
