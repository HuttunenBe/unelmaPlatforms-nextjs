'use client';

import { Product } from '@/types/product.types';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/lib/store';
import { addToCart } from '@/lib/features/cart/cartSlice';
import {
  showErrorMessage,
  showSuccessMessage,
} from '@/components/Common/SweetAlert/SweetAlert';
import { useTranslations } from 'next-intl';

export default function ProductHeader({ product }: { product: Product }) {
  const dispatch = useDispatch<AppDispatch>();
  const t = useTranslations('ProductHeader');

  const imageUrl = product.image?.url
    ? product.image.url
    : '/product_placeholder.png';

  const imageAlt =
    product.image?.alternativeText ||
    product.title ||
    t('imageAltFallback');

  const handleAddToCart = () => {
    try {
      dispatch(
        addToCart({
          id: product.documentId,
          title: product.title,
          price: product.price,
          image: imageUrl,
        }),
      );

      showSuccessMessage(
        t('alertAddedTitle'),
        `${t('alertAddedText')} <a style="color:#0d2535;font-size:1.1rem" href="/cart">${t('viewCart')}</a>`,
              
      );
    } catch {
      showErrorMessage(t('alertErrorTitle'), t('alertErrorText'));
    }
  };

  return (
    <section className="flex flex-col md:flex-row gap-10 mb-20">
      <div className="md:w-1/2">
        <Image
          src={imageUrl}
          alt={imageAlt}
          width={800}
          height={800}
          unoptimized
          className="
            rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.12)]
            w-full h-auto object-cover
          "
        />
      </div>

      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-primary-shade-70 leading-tight mb-4">
          {product.title}
        </h1>

        {product.shortDescription && (
          <p className="text-primary-shade-20 leading-relaxed text-base sm:text-lg mb-6">
            {product.shortDescription}
          </p>
        )}

        <p className="text-2xl sm:text-3xl font-semibold text-primary mb-8">
          {product.price
            ? t('price', { price: product.price })
            : t('priceUnavailable')}
        </p>

        <button
          onClick={handleAddToCart}
          className="
            w-full sm:w-auto
            px-8 py-4 rounded-xl
            text-white font-semibold text-lg
            bg-primary hover:bg-primary-shade-20
            transition-transform duration-200
            hover:scale-[1.02] active:scale-[0.97]
          "
        >
          {t('addToCart')} →
        </button>
      </div>
    </section>
  );
}
