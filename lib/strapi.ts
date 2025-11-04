export async function getBlogPosts(page = 1, pageSize = 5, search?: string) {
  try {
    const params = new URLSearchParams({
      "pagination[page]": page.toString(),
      "pagination[pageSize]": pageSize.toString(),
      "populate": "*",
    });

    if (search) {
      params.append("filters[$or][0][title][$containsi]", search);
      params.append("filters[$or][1][excerpt][$containsi]", search);
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/blogs?${params.toString()}`,
      { cache: "no-store" }
    );

    const json = await res.json();
    return json;
  } catch (err) {
    console.error("Error fetching blogs:", err);
    return { data: [], meta: null };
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
