'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product.types';
import { ButtonLink } from '@/components/ui/button-link';
import { StarIcon as OutlineStarIcon } from '@heroicons/react/24/outline';
import { StarIcon as SolidStarIcon } from '@heroicons/react/24/solid';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/lib/store';
import { addToCart } from '@/lib/features/cart/cartSlice';
import {
  showErrorMessage,
  showSuccessMessage,
} from '../Common/SweetAlert/SweetAlert';
import { useLocale, useTranslations } from 'next-intl';

interface ProductCardProps {
  product: Product;
  strapiUrl: string;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch<AppDispatch>();

  const locale = useLocale();
  const t = useTranslations('Products');
  const tAlerts = useTranslations('Alerts');

  const imageUrl = product.image?.url
    ? `${product.image.url}`
    : '/product_placeholder.png';

  const ratingValue = product.rating ?? 0;
  const maxStars = 5;

  const productHref = `/${locale}/products/${product.slug}`;
  const cartHref = `/${locale}/cart`;

  const handleAddToCart = () => {
    try {
      const cartImageUrl = product.image?.url
        ? `${product.image.url}`
        : '/product_placeholder.png';

      dispatch(
        addToCart({
          id: product.documentId,
          title: product.title,
          price: product.price,
          image: cartImageUrl,
        }),
      );

      showSuccessMessage(
        tAlerts('successTitle'),
        `${t('addedToCart')} <a style="color: #0d2535; font-size: 1.2rem" href="${cartHref}">${t('viewCart')}</a>`,
      );
    } catch {
      showErrorMessage(tAlerts('errorTitle'), tAlerts('defaultError'));
    }
  };

  return (
    <div className="flex flex-col bg-white shadow-lg overflow-hidden h-190 [@media(max-width:1440px)]:h-160">
      {/* IMAGE */}
      <Link href={productHref}>
        <div className="relative w-full aspect-4/3 bg-gray-100">
          <Image
            src={imageUrl}
            alt={product.title}
            width={1200}
            height={900}
            unoptimized
            className="object-cover w-full h-full"
          />
        </div>
      </Link>

      {/* CONTENT */}
      <div className="flex flex-col px-10 pt-6 pb-5 h-full">
        {/* RATING */}
        <div className="flex justify-center mb-10">
          {Array.from({ length: maxStars }).map((_, i) => {
            const filled = i < Math.round(ratingValue);
            const Star = filled ? SolidStarIcon : OutlineStarIcon;
            return (
              <Star
                key={i}
                className={`h-4 w-4 ${filled ? 'text-black' : 'text-gray-300'}`}
              />
            );
          })}
        </div>

        {/* TITLE */}
        <h2 className="text-4xl [@media(max-width:1440px)]:text-3xl font-semibold text-gray-900 mb-6">
          {product.title}
        </h2>

        {/* PRICE ROW */}
        <div className="mb-6">
          <p className="text-4xl [@media(max-width:1440px)]:text-3xl font-light italic text-gray-900">
            €{product.price.toFixed(2)}
            {product.originalPrice && product.originalPrice > product.price && (
              <span
                className="
                  ml-3 
                  text-3xl [@media(max-width:1440px)]:text-2xl
                  italic 
                  text-gray-400 
                  line-through 
                  font-slim
                "
              >
                €{product.originalPrice.toFixed(2)}
              </span>
            )}
          </p>
        </div>

        {/* DESCRIPTION */}
        <p className="[@media(max-width:1440px)]:text-base md:text-xl text-gray-600 leading-snug line-clamp-3 min-h-15">
          {product.shortDescription ?? ''}
        </p>

        {/* BUTTONS */}
        <div className="mt-auto flex gap-4 pt-4 [@media(max-width:1440px)]:pt-4 pb-4">
          <button
            onClick={handleAddToCart}
            className="
              flex-1 flex items-center justify-center
              bg-primary
              text-white
              font-semibold
              text-xl [@media(max-width:1441px)]:text-base
              px-6 py-5 [@media(max-width:1441px)]:px-2 [@media(max-width:1441px)]:py-3
              rounded-md
            "
          >
            {t('buyNow')}
          </button>

          <ButtonLink
            href={productHref}
            variant="clean"
            className="
              flex-1 text-center
              text-primary
              bg-white
              font-semibold
              px-6 py-5
              [@media(max-width:1441px)]:px-2 [@media(max-width:1441px)]:py-3
              rounded-md
              text-xl [@media(max-width:1441px)]:text-base
              border border-primary
            "
          >
            {t('viewDetails')}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
