export async function getBlogCategories() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/categories`,
      { cache: 'no-store' },
    );

    if (!res.ok) throw new Error('Failed to fetch categories');

    const { data } = await res.json();
    return data ?? [];
  } catch (err) {
    console.error('Error fetching categories:', err);
    return [];
  }
}

export async function getBlogPosts(
  page = 1,
  pageSize = 6,
  search?: string,
  category?: string,
  tag?: string,
) {
  try {
    const params = new URLSearchParams({
      'pagination[page]': String(page),
      'pagination[pageSize]': String(pageSize),
      populate: '*',
    });

    if (search?.trim()) {
      params.append('filters[$or][0][title][$containsi]', search);
      params.append('filters[$or][1][excerpt][$containsi]', search);
    }

    if (category?.trim()) {
      params.append('filters[category][slug][$eq]', category);
    }

    if (tag?.trim()) {
      params.append('filters[tags][slug][$eq]', tag);
    }

    const url = `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?${params.toString()}`;

    const res = await fetch(url, { cache: 'no-store' });

    if (!res.ok) throw new Error(`Strapi error: ${res.status}`);

    const json = await res.json();
    return json ?? { data: [], meta: null };
  } catch (err) {
    console.error('Error fetching blogs:', err);
    return { data: [], meta: null };
  }
}

export async function getBlogBySlug(slug?: string) {
  if (!slug) {
    console.warn('getBlogBySlug called without slug');
    return null;
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
      { cache: 'no-store' },
    );

    if (!res.ok) {
      console.error('Failed to fetch blog:', res.status, res.statusText);
      return null;
    }

    const { data } = await res.json();
    return data?.[0] ?? null;
  } catch (err) {
    console.error('Error fetching blog:', err);
    return null;
  }
}

export async function getCommentsByBlogId(blogDocumentId?: string) {
  if (!blogDocumentId) {
    console.warn('getCommentsByBlogDocumentId called without blogDocumentId');
    return [];
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/comments?filters[blog][documentId][$eq]=${blogDocumentId}&populate[author][populate]=avatar`,
      { cache: 'no-store' },
    );

    if (!res.ok) throw new Error(`Strapi error: ${res.status}`);

    const { data } = await res.json();
    return data ?? [];
  } catch (err) {
    console.error('Error fetching comments:', err);
    return [];
  }
}

export async function getNextBlog(publishedAt: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?filters[publishedAt][$gt]=${publishedAt}&sort=publishedAt:asc&populate=*`,
  );
  const { data } = await res.json();
  return data?.[0] ?? null;
}

export async function getPrevBlog(publishedAt: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?filters[publishedAt][$lt]=${publishedAt}&sort=publishedAt:desc&populate=*`,
  );
  const { data } = await res.json();
  return data?.[0] ?? null;
}
