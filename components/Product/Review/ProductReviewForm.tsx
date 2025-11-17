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
      className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm"
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Leave a review
      </h3>

      <div className="flex items-center gap-2 mb-4">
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
              size={28}
              className={`transition-colors ${
                (hoverRating || rating) >= star
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>

      <textarea
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500"
        rows={4}
        placeholder="Write your thoughts..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        required
      ></textarea>

      <button
        type="submit"
        className="px-6 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
      >
        Submit Review
      </button>
    </form>
  );
}
