export async function getReviewsByProductId(productDocId?: string) {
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
    console.log(data);
    return data ?? [];
  } catch (err) {
    console.error('Error fetching reviews:', err);
    return [];
  }
}
