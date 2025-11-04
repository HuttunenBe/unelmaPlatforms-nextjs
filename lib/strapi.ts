export async function getBlogPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?populate=*`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error("Failed to fetch blogs:", res.status, res.statusText);
      return [];
    }

    const { data } = await res.json();
    return data || [];
  } catch (err) {
    console.error("Error fetching blogs:", err);
    return [];
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?filters[slug][$eq]=${slug}&populate=*`,
      { cache: 'no-store' }
    );

    if (!res.ok) {
      console.error("Failed to fetch blog:", res.status, res.statusText);
      return null;
    }

    const { data } = await res.json();
    return data?.[0] ?? null;
  } catch (err) {
    console.error("Error fetching blog:", err);
    return null;
  }
}

export async function getCommentsByBlogId(blogId: number) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/comments?filters[blog][id][$eq]=${blogId}&populate=*`,
      { cache: 'no-store' }
    );
    const { data } = await res.json();
    return data || [];
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
}
