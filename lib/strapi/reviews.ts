import { authOptions } from '@/auth';
import { Review } from '@/types/review.types';
import { getServerSession } from 'next-auth';

export async function getReviewsByProductId(productDocId?: string) {
  if (!productDocId) {
    console.warn('getReviewsByProductId called without product documentId');
    return [];
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/reviews?filters[product][documentId][$eq]=${productDocId}&populate[users_permissions_user][populate]=avatar`,
      { cache: 'no-store' },
    );

    if (!res.ok) throw new Error(`Strapi error: ${res.status}`);

    const { data } = await res.json();
    return data ?? [];
  } catch (err) {
    console.error('Error fetching reviews:', err);
    return [];
  }
}

export async function checkExistingReview(
  productDocumentId: string,
): Promise<{ hasReviewed: boolean; existingReview?: Review }> {
  const session = await getServerSession(authOptions);

  if (!session || !session.jwt) return { hasReviewed: false };
  const reviewRes = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/reviews?populate=*&filters[users_permissions_user][id][$eq]=${session.user?.id}&filters[product][documentId][$eq]=${productDocumentId}`,
  );

  const reviewData = await reviewRes.json();

  if (!reviewData.data || reviewData.data.length === 0) {
    return { hasReviewed: false };
  }

  const existingReview = reviewData.data[0];

  return {
    hasReviewed: true,
    existingReview,
  };
}
