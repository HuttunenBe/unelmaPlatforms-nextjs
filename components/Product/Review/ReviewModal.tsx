'use client';

import { useState } from 'react';
import { StarIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { Review } from '@/types/review.types';
import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import {
  showErrorMessage,
  showSuccessMessage,
} from '@/components/Common/SweetAlert/SweetAlert';

export default function ReviewModal({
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
  const [rating, setRating] = useState(review?.rating ?? 0);
  const [text, setText] = useState(review?.review ?? '');
  const [title, setTitle] = useState(review?.title ?? '');
  const [loading, setLoading] = useState(false);

  const originalRating = review?.rating ?? 0;
  const originalText = review?.review ?? '';
  const originalTitle = review?.title ?? '';

  const isUnchanged =
    rating === originalRating &&
    text.trim() === originalText.trim() &&
    title.trim() === originalTitle.trim();

  const isInvalid = rating <= 0 || text.trim().length === 0;

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );

    if ((formEntries['unelma'] || '').toString().trim()) return;

    const cleanedReview = {
      rating,
      review: text.trim(),
      title: title.trim(),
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
        showErrorMessage(data.error || 'Something went wrong.');
        return;
      }

      showSuccessMessage(
        data.message || 'Your review was updated successfully!',
      );

      onClose();
    } catch {
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
      <form
        onSubmit={handleUpdate}
        className="bg-white/90 p-8 backdrop-blur-sm rounded-lg border border-white-shade-30 shadow-xl max-w-lg w-full relative"
      >
        <input
          type="text"
          name="unelma"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-primary-shade-70 cursor-pointer"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <h3 className="text-xl font-semibold text-primary-shade-70 mb-4">
          Edit Your Review
        </h3>

        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              onClick={() => setRating(i + 1)}
              className={`w-6 h-6 cursor-pointer ${
                i < rating ? 'text-yellow-400' : 'text-primary-shade-20/30'
              }`}
            />
          ))}
        </div>

        <textarea
          className="w-full p-3 h-28 rounded-lg border border-white-shade-30 bg-white/70"
          placeholder="Write your thoughts..."
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <button
          disabled={loading || isUnchanged || isInvalid}
          type="submit"
          className={`
            mt-4 w-full py-3 rounded-lg 
            bg-primary text-white transition 
            flex justify-center
            ${
              loading || isUnchanged || isInvalid
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-[#1d6184] cursor-pointer'
            }
          `}
        >
          {loading ? <LoadingSpinner size="small" /> : 'Save changes'}
        </button>
      </form>
    </div>
  );
}
