import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';

export async function getProductCategories() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/product-categories`,
      { cache: 'no-store' },
    );

    if (!res.ok) throw new Error('Failed to fetch product categories');

    const { data } = await res.json();
    return data ?? [];
  } catch (err) {
    console.error('Error fetching product categories:', err);
    return [];
  }
}

export async function getProducts(
  page = 1,
  pageSize = 8,
  search?: string,
  category?: string,
  minPrice?: number,
  maxPrice?: number,
  minRating?: number,
) {
  try {
    const params = new URLSearchParams({
      'pagination[page]': String(page),
      'pagination[pageSize]': String(pageSize),
      populate: '*',
    });

    if (search?.trim()) {
      params.append('filters[$or][0][title][$containsi]', search);
      params.append('filters[$or][1][description][$containsi]', search);
    }

    if (category?.trim()) {
      params.append('filters[product_category][slug][$eq]', category);
    }

    if (minPrice != null) {
      params.append('filters[price][$gte]', String(minPrice / 1000));
    }

    if (maxPrice != null) {
      params.append('filters[price][$lte]', String(maxPrice / 1000));
    }
    if (minRating != null) {
      params.append('filters[rating][$gte]', String(minRating));
    }

    const url = `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/products?${params.toString()}`;
    const res = await fetch(url, { cache: 'no-store' });

    if (!res.ok) throw new Error(`Strapi error: ${res.status}`);

    const json = await res.json();
    return json ?? { data: [], meta: null };
  } catch (err) {
    console.error('Error fetching products:', err);
    return { data: [], meta: null };
  }
}

export async function getProductBySlug(slug?: string) {
  if (!slug) {
    console.warn('getProductBySlug called without slug');
    return null;
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/products?filters[slug][$eq]=${encodeURIComponent(
        slug,
      )}&populate=*`,
      { cache: 'no-store' },
    );

    if (!res.ok) {
      console.error('Failed to fetch product:', res.status, res.statusText);
      return null;
    }

    const { data } = await res.json();
    return data?.[0] ?? null;
  } catch (err) {
    console.error('Error fetching product:', err);
    return null;
  }
}

export async function getCurrentMaxPrice() {
  try {
    const maxPriceRes = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/products?fields=price&sort=price:desc&pagination[limit]=1`,
      { cache: 'no-store' },
    );

    const maxPriceData = await maxPriceRes.json();

    const rawMaxPrice = maxPriceData.data?.[0]?.price ?? 0;
    const maxProductPrice = Math.round(rawMaxPrice * 1000);
    return maxProductPrice;
  } catch (err) {
    console.error('Error fetching max price:', err);
    return 0;
  }
}

export async function getPurchaseStatus(productDocumentId: string) {
  const session = await getServerSession(authOptions);

  if (!session || !session.jwt) return { hasPurchased: false };

  const ordersRes = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/orders?populate=products&filters[users_permissions_user][id][$eq]=${session.user?.id}&filters[products][documentId][$eq]=${productDocumentId}`,
    {
      headers: {
        Authorization: `Bearer ${session.jwt}`,
      },
    },
  );

  const ordersData = await ordersRes.json();

  if (!ordersData.data || ordersData.data.length === 0) {
    return { hasPurchased: false };
  }

  const earliestOrder = ordersData.data[0];
  const purchaseDate = new Date(earliestOrder.createdAt);

  return {
    hasPurchased: true,
    purchaseDate,
  };
}
