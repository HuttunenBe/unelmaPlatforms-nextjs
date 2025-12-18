'use client';

import { useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { Review } from '@/types/review.types';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import {
  showErrorMessage,
  showSuccessMessage,
} from '@/components/Common/SweetAlert/SweetAlert';
import BaseModal from './BaseModal';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { validateProductReview } from '@/lib/productReviewValidation';

export function EditReviewModal({
  review,
  isOpen,
  onClose,
  productId,
}: {
  review?: Review;
  isOpen: boolean;
  onClose: () => void;
  productId: string;
}) {
  const t = useTranslations('ProductReview');
  const tAlerts = useTranslations('Alerts');

  const [rating, setRating] = useState(review?.rating ?? 0);
  const [text, setText] = useState(review?.review ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const originalRating = review?.rating ?? 0;
  const originalText = review?.review ?? '';

  const isUnchanged =
    rating === originalRating && text.trim() === originalText.trim();

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setError(null);

    const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if ((formEntries['unelma'] || '').toString().trim()) return;

    // Validate (i18n keys)
    const errorKey = validateProductReview({ rating, review: text });
    if (errorKey) {
      setError(t(errorKey));
      return;
    }

    const cleanedReview = {
      rating,
      review: text.trim(),
      date: new Date().toISOString(),
      productDocumentId: productId,
      reviewId: review?.documentId,
    };

    setLoading(true);

    try {
      const response = await fetch('/api/reviews', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedReview),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(tAlerts('errorTitle'), t('errors.generic'));
        return;
      }

      showSuccessMessage(tAlerts('successTitle'), t('edit.success'));

      onClose();
      router.refresh();
    } catch {
      showErrorMessage(tAlerts('errorTitle'), t('errors.tryAgain'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <BaseModal isOpen={isOpen} onClose={onClose}>
      <h3 className="text-xl font-semibold text-primary-shade-70 mb-4 text-center">
        {t('edit.title')}
      </h3>

      <form onSubmit={handleUpdate}>
        <div className="flex justify-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              onClick={() => {
                setRating(i + 1);
                setError(null);
              }}
              className={`w-6 h-6 cursor-pointer ${
                i < rating ? 'text-white-shade-80' : 'text-primary-shade-20/30'
              }`}
            />
          ))}
        </div>

        <textarea
          className="w-full p-3 h-28 rounded-lg border border-white-shade-30 bg-white/70 mb-2"
          placeholder={t('edit.placeholder')}
          value={text}
          onChange={e => {
            setText(e.target.value);
            setError(null);
          }}
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div className="flex justify-center">
          <button
            disabled={loading || isUnchanged}
            type="submit"
            className={`
      flex w-40 items-center justify-center px-4 py-2 rounded-lg
      bg-primary text-white transition
      ${
        loading || isUnchanged
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:bg-[#1d6184] cursor-pointer'
      }
    `}
          >
            {loading ? <LoadingSpinner size="small" /> : t('edit.saveChanges')}
          </button>
        </div>
      </form>
    </BaseModal>
  );
}
