'use client';

import { useState } from 'react';
import { BiStar } from 'react-icons/bi';
import {
  showErrorMessage,
  showSuccessMessage,
} from '@/components/Common/SweetAlert/SweetAlert';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import BaseModal from './BaseModal';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { validateProductReview } from '@/lib/productReviewValidation';

export function CreateReviewModal({
  isOpen,
  onClose,
  productId,
}: {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
}) {
  const t = useTranslations('ProductReview');
  const tAlerts = useTranslations('Alerts');

  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    // Validate (returns key)
    const errorKey = validateProductReview({ rating, review: reviewText });
    if (errorKey) {
      setError(t(errorKey));
      return;
    }

    const cleanedReview = {
      rating,
      review: reviewText.trim(),
      date: new Date().toISOString(),
      productId,
    };

    setLoading(true);

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedReview),
      });

      const data = await response.json();

      if (!response.ok) {
        showErrorMessage(
          tAlerts('errorTitle'),
          data.error || t('errors.generic'),
        );
        return;
      }

      showSuccessMessage(
        tAlerts('successTitle'),
        data.message || t('create.success'),
      );

      setReviewText('');
      setRating(0);
      onClose();
      router.refresh();
    } catch {
      showErrorMessage(tAlerts('errorTitle'), t('errors.tryAgain'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose}>
      <h3 className="text-xl font-semibold text-primary-shade-70 mb-4">
        {t('create.title')}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 mb-5">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              type="button"
              key={star}
              onClick={() => {
                setRating(star);
                setError(null);
              }}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="focus:outline-none"
            >
              <BiStar
                size={30}
                className={`transition-colors ${
                  (hoverRating || rating) >= star
                    ? 'text-[gold] fill-[gold]'
                    : 'text-primary-shade-20/40'
                }`}
              />
            </button>
          ))}
        </div>

        <textarea
          className="w-full p-3.5 text-sm bg-gray-50 rounded-lg border border-[rgba(13,37,53,0.10)] text-primary-shade-70 placeholder-primary-shade-20/60 focus:outline-none focus:ring-2 focus:ring-primary transition mb-2"
          rows={4}
          placeholder={t('create.placeholder')}
          value={reviewText}
          onChange={e => {
            setReviewText(e.target.value);
            setError(null);
          }}
          required
        />

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <button
          disabled={loading}
          type="submit"
          className={`px-7 py-3 w-full sm:w-auto rounded-lg text-white font-semibold text-sm sm:text-base bg-primary transition-transform duration-200 active:scale-[0.97]
            ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary-shade-20 hover:scale-[1.02] cursor-pointer'}`}
        >
          {loading ? <LoadingSpinner size="small" /> : t('create.submit')}
        </button>
      </form>
    </BaseModal>
  );
}
