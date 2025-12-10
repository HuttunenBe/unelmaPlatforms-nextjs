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

export function CreateReviewModal({
  isOpen,
  onClose,
  productId,
}: {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
}) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const router = useRouter();

  const isInvalid = rating <= 0 || reviewText.trim().length === 0;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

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
        showErrorMessage(data.error || 'Something went wrong.');
        return;
      }

      showSuccessMessage(
        data.message || 'Your review was submitted successfully!',
      );
      setReviewText('');
      setRating(0);
      onClose();
      router.refresh();
    } catch {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose}>
      <h3 className="text-xl font-semibold text-primary-shade-70 mb-4">
        Leave a Review
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 mb-5">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              type="button"
              key={star}
              onClick={() => setRating(star)}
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
          className="w-full p-3.5 text-sm bg-gray-50 rounded-lg border border-[rgba(13,37,53,0.10)] text-primary-shade-70 placeholder-primary-shade-20/60 focus:outline-none focus:ring-2 focus:ring-primary transition mb-5"
          rows={4}
          placeholder="Share your thoughts about this product..."
          value={reviewText}
          onChange={e => setReviewText(e.target.value)}
          required
        />

        <button
          disabled={loading || isInvalid}
          type="submit"
          className="px-7 py-3 w-full sm:w-auto rounded-lg text-white font-semibold text-sm sm:text-base bg-primary hover:bg-primary-shade-20 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] cursor-pointer"
        >
          {loading ? <LoadingSpinner size="small" /> : 'Submit Review'}
        </button>
      </form>
    </BaseModal>
  );
}
