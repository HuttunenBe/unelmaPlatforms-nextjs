'use client';

import { useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { Product } from '@/types/product.types';
import ReviewList from './ReviewList';
import { Review } from '@/types/review.types';
import { CreateReviewModal } from './Modal/CreateReviewModal';
import { EditReviewModal } from './Modal/EditReviewModal';
import MessageOnlyModal from './Modal/MessageOnlyModal';
import { signIn, useSession } from 'next-auth/react';
import { formatDate } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import DeleteReviewButton from './DeleteReviewButton';

export default function ProductReviewSection({
  reviews,
  product,
  purchaseInfo,
  existingReviewInfo,
}: {
  reviews: Review[];
  product: Product;
  purchaseInfo: { hasPurchased: boolean; purchaseDate?: string | Date | null };
  existingReviewInfo: { hasReviewed: boolean; existingReview?: Review };
}) {
  const t = useTranslations('ProductReview');
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  const { hasPurchased, purchaseDate } = purchaseInfo;
  const { existingReview } = existingReviewInfo;

  const totalReviews = reviews.length;
  const averageRating = product.rating ?? 0;

  const session = useSession();
  const handleLeaveReviewClick = () => setModalOpen(true);

  const starCounts = [5, 4, 3, 2, 1].map(
    star => reviews.filter(r => r.rating === star).length,
  );

  const hasReviews = totalReviews > 0;
  const formattedPurchaseDate =
    typeof purchaseDate === 'string' && purchaseDate
      ? formatDate(new Date(purchaseDate))
      : purchaseDate instanceof Date
        ? formatDate(purchaseDate)
        : undefined;

  return (
    <section className="mt-10 border-t border-gray-200 pt-12">
      <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12 mb-8">
        <div className="flex flex-col items-start gap-3 lg:w-1/3">
          <h2 className="text-2xl font-semibold white-shade-80">
            {t('customerRating')}
          </h2>

          {hasReviews && (
            <div className="flex items-center gap-3">
              <StarIcon className="w-8 h-8 text-white-shade-80" />
              <span className="text-3xl font-bold text-white-shade-80">
                {averageRating.toFixed(1)}
              </span>
            </div>
          )}

          <span className="white-shade-80">
            {t('reviewsCount', { count: totalReviews })}
          </span>

          {hasReviews && (
            <div className="mt-4 w-full">
              {starCounts.map((count, idx) => {
                const star = 5 - idx;
                const percentage = (count / totalReviews) * 100;
                return (
                  <div key={star} className="flex items-center gap-2 mb-2">
                    <span className="w-6 text-sm font-medium">{star}★</span>
                    <div className="flex-1 h-3 bg-gray-200 rounded overflow-hidden">
                      <div
                        className="h-3 bg-black"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-sm text-gray-600 text-right">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 w-full flex flex-col gap-3">
            {session.data?.user ? (
              <>
                {!existingReview && (
                  <>
                    {formattedPurchaseDate && (
                      <p className="text-gray-700 text-sm">
                        {t.rich('purchasedOn', {
                          date: formattedPurchaseDate, // <- always string here
                          strong: chunks => <strong>{chunks}</strong>,
                        })}
                      </p>
                    )}

                    <button
                      onClick={handleLeaveReviewClick}
                      className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-[#1d6184] transition cursor-pointer w-full"
                    >
                      {t('leaveReview')}
                    </button>
                  </>
                )}

                {existingReview && (
                  <div className="flex flex-col items-center gap-3">
                    <button
                      onClick={handleLeaveReviewClick}
                      className="flex w-40 items-center justify-center px-4 py-2 rounded-lg bg-primary text-white transition hover:bg-[#1d6184] cursor-pointer"
                    >
                      {t('editMyReview')}
                    </button>

                    <DeleteReviewButton
                      reviewId={existingReview.documentId}
                      productId={product.documentId}
                    />
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={handleLeaveReviewClick}
                className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-[#1d6184] transition cursor-pointer w-full"
              >
                {t('leaveReview')}
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 mt-8 lg:mt-0">
          {hasReviews ? (
            <ReviewList reviews={reviews} />
          ) : (
            <div className="flex flex-col items-center justify-center p-8 border border-dashed border-gray-300 rounded-lg text-gray-500 gap-4">
              <StarIcon className="w-12 h-12 text-gray-300" />
              <p className="text-center text-gray-600">{t('noReviewsYet')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Not logged in */}
      {modalOpen && !session.data?.user && (
        <MessageOnlyModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          message={
            <>
              <p>{t('verifiedBuyersTitle')}</p>
              <p className="mt-2">{t('verifiedBuyersReason')}</p>
              <p className="mt-2">
                {t('signInPrompt')}{' '}
                <button
                  className="font-bold text-primary cursor-pointer"
                  onClick={() =>
                    signIn(undefined, { callbackUrl: window.location.href })
                  }
                >
                  {t('signIn')}
                </button>
              </p>
            </>
          }
        />
      )}

      {/* Logged in, not purchased */}
      {modalOpen && session.data?.user && !hasPurchased && !existingReview && (
        <MessageOnlyModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          message={
            <>
              <p>{t('notPurchasedTitle')}</p>
              <p className="mt-2">{t('notPurchasedBody')}</p>
            </>
          }
        />
      )}

      {/* Create review */}
      {modalOpen && session.data?.user && hasPurchased && !existingReview && (
        <CreateReviewModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          productId={product.documentId}
        />
      )}

      {/* Edit review */}
      {modalOpen && existingReview && (
        <EditReviewModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          review={existingReview}
          productId={product.documentId}
        />
      )}
    </section>
  );
}
