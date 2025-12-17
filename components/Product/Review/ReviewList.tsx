'use client';

import { Review } from '@/types/review.types';
import ReviewCard from './ReviewCard';
import { useTranslations } from 'next-intl';

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  const t = useTranslations('ProductReview');

  if (!reviews || reviews.length === 0) return null;

  // always show only 2, then load more (will do later)
  return (
    <div className="flex flex-col gap-6">
      {reviews.slice(0, 2).map(review => (
        <ReviewCard key={review.id} review={review} />
      ))}

      {reviews.length > 2 && (
        <div className="flex justify-center">
          <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-[#1d6184] transition cursor-pointer">
            {t('loadMore')}
          </button>
        </div>
      )}
    </div>
  );
}
