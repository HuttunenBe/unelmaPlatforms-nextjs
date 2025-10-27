export async function getBlogPosts() {
  const res = await fetch(`${process.env.STRAPI_URL}/api/blogs?populate=*`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  const { data } = await res.json();
  return data;
}

export async function getBlogBySlug(slug: string) {
  const res = await fetch(
    `${process.env.STRAPI_URL}/api/blogs?filters[slug][$eq]=${slug}&populate=*`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch blog");
  const { data } = await res.json();
  return data[0];
}
