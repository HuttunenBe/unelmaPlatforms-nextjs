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
    product.image?.alternativeText || product.title || t('imageAltFallback');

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
         shadow-[0_18px_45px_rgba(0,0,0,0.12)]
            w-full h-auto object-cover
          "
        />
      </div>

      <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left">
        <h1 className="text-xl md:text-5xl font-bold text-primary-shade-70 leading-tight mb-4">
          {product.title}
        </h1>

        {product.shortDescription && (
          <p className="text-white-shade-70 leading-relaxed text-base md:text-lg mb-6">
            {product.shortDescription}
          </p>
        )}

        <p className="text-3xl md:text-4xl font-light italic text-black mb-8">
          {product.price
            ? t('price', { price: product.price })
            : t('priceUnavailable')}
        </p>

        <div className="flex justify-center md:justify-start">
          <button
            onClick={handleAddToCart}
            className="
      group relative inline-flex items-center justify-center
      h-16 w-[220px]
      overflow-hidden
      rounded-md
      bg-primary text-white
      text-sm md:text-base font-semibold tracking-[1.2px]
      shadow-[0_4px_12px_rgba(0,0,0,0.1)]
      transition-all duration-300 ease-out
      hover:shadow-lg hover:scale-105
      active:scale-[0.97]
    "
          >
            <span
              className="
        absolute inset-0 flex items-center justify-center
        px-4 md:px-6
        bg-primary
        transform -translate-x-full
        transition-transform duration-300 ease-out
        group-hover:translate-x-0
      "
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>

            <span
              className="
        absolute inset-0 flex items-center justify-center
        px-4 md:px-6
        transition-transform duration-300 ease-out
        group-hover:translate-x-full
      "
            >
              {t('addToCart')}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
