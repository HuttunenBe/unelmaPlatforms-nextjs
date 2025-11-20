'use client';

import { useState } from 'react';
import { BiStar } from 'react-icons/bi';
import {
  ProductReviewValues,
  ProductReviewFormProps,
} from '@/types/review.types';
import { validateProductReview } from '@/lib/productReviewValidation';
import { ErrorMessage } from '@/types/contact.types';
import {
  showSuccessMessage,
  showErrorMessage,
} from '../../Common/SweetAlert/SweetAlert';

export default function ProductReviewForm({ product }: ProductReviewFormProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorMessage>(null);

  const [reviewValues, setReviewValues] = useState<ProductReviewValues>({
    productId: product.id,
    productTitle: product.title,
    rating,
    reviewText: '',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError(null);

    const cleanedReview = {
      // productId: product.id,
      productTitle: (product.title || '').trim(),
      rating: Number(rating),
      reviewText: reviewValues.reviewText || ''.trim(),
      date: new Date().toISOString(),
    };

    const formEntries = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );
    if ((formEntries['unelma'] || '').toString().trim()) return;

    const errorMessage = validateProductReview(cleanedReview);
    if (errorMessage) {
      setError(errorMessage);
      showErrorMessage(errorMessage);
      return;
    }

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

      console.log('Review submitted:', {
        productId: { id: product.id },
        rating: reviewValues.rating,
        reviewText: reviewValues.reviewText,
      });

      showSuccessMessage(data.message || 'Subscribed successfully!');

      //setError(null); //is this needed?
      setReviewValues({
        //productId: product.id,
        rating,
        reviewText: '',
      });
      // setRating(0);
      //setReviewText('');
    } catch {
      //setError('sSomething went wrong. Try again!');
      showErrorMessage('Something went wrong. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        bg-white/70 backdrop-blur 
        p-6 rounded-2xl
        border border-[rgba(13,37,53,0.06)]
        shadow-[0_10px_32px_rgba(0,0,0,0.08)]
      "
    >
      <h3 className="text-xl font-semibold mb-4 text-(--primary-shade-70)">
        Leave a review
      </h3>
      {error && <p className="text-red-300 text-sm">{error}</p>}

      <input
        type="hidden"
        name="unelma"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />
      <input
        type="hidden"
        name="ts"
        value={Date.now()}
        autoComplete="off"
        tabIndex={-1}
      ></input>

      <div className="flex items-center gap-2 mb-5">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            type="button"
            key={star}
            onClick={() => {
              setRating(star);
            }}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="focus:outline-none"
          >
            <BiStar
              size={30}
              className={`
                transition-colors
                ${
                  (hoverRating || rating) >= star
                    ? 'text-[gold] fill-[gold]'
                    : 'text-(--primary-shade-20)/40'
                }
              `}
            />
          </button>
        ))}
      </div>

      <textarea
        className="
          w-full p-3.5 text-sm
          bg-gray-50 rounded-xl
          border border-[rgba(13,37,53,0.10)]
          text-(--primary-shade-70)
          placeholder-(--primary-shade-20)/60
          focus:outline-none focus:ring-2 focus:ring-(--primary)
          transition
          mb-5
        "
        rows={4}
        placeholder="Share your thoughts about this product..."
        value={reviewValues.reviewText}
        onChange={e =>
          setReviewValues({
            ...reviewValues,
            reviewText: e.target.value,
          })
        }
        required
      />

      <button
        type="submit"
        className="
          px-7 py-3 w-full sm:w-auto
          rounded-xl text-white font-semibold text-sm sm:text-base
          bg-(--primary) hover:bg-(--primary-shade-20)
          transition-transform duration-200
          hover:scale-[1.02] active:scale-[0.97]
          shadow-[0_14px_28px_rgba(42,125,177,0.30)]
        "
      >
        Submit Review
      </button>
    </form>
  );
}
