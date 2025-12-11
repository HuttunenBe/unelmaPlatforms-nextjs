import { authOptions } from '@/auth';
import { Review } from '@/types/review.types';
import { getServerSession } from 'next-auth';

export async function getReviewsByProductId(productDocId?: string) {
  console.log(`This is your answer!!!!! ${productDocId}`);
  if (!productDocId) {
    console.warn('getReviewsByProductId called without product documentId');
    return [];
  }

  try {
    const url = new URL(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/reviews`);

    url.searchParams.append('filters[product][documentId][$eq]', productDocId);

    url.searchParams.append(
      'populate[users_permissions_user][fields][0]',
      'id',
    );
    url.searchParams.append(
      'populate[users_permissions_user][fields][1]',
      'username',
    );
    url.searchParams.append(
      'populate[users_permissions_user][fields][2]',
      'name',
    );
    url.searchParams.append(
      'populate[users_permissions_user][fields][3]',
      'country',
    );

    url.searchParams.append('populate[product][fields][0]', 'documentId');
    url.searchParams.append('populate[product][fields][1]', 'title');
    url.searchParams.append('populate[product][fields][2]', 'slug');

    const res = await fetch(url.toString(), { cache: 'no-store' });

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
  console.log('0');
  const session = await getServerSession(authOptions);

  if (!session || !session.jwt) return { hasReviewed: false };
  console.log('1');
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
