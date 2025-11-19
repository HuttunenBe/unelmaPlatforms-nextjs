"use client";

import { useState } from "react";
import { BiStar } from "react-icons/bi";

interface ProductReviewFormProps {
  productId: number;
}

export default function ProductReviewForm({ productId }: ProductReviewFormProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Review submitted:", { productId, rating, reviewText });
    alert("Thank you for your review!");
    setRating(0);
    setReviewText("");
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

      <div className="flex items-center gap-2 mb-5">
        {[1, 2, 3, 4, 5].map((star) => (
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
              className={`
                transition-colors
                ${
                  (hoverRating || rating) >= star
                    ? "text-[gold] fill-[gold]"
                    : "text-(--primary-shade-20)/40"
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
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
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
