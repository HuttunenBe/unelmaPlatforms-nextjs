export async function getProductCategories() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/product-categories`,
      { cache: "no-store" }
    );

    if (!res.ok) throw new Error("Failed to fetch product categories");

    const { data } = await res.json();
    return data ?? [];
  } catch (err) {
    console.error("Error fetching product categories:", err);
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
  minRating?: number
) {
  try {
    const params = new URLSearchParams({
      "pagination[page]": String(page),
      "pagination[pageSize]": String(pageSize),
      populate: "*",
    });

    if (search?.trim()) {
      params.append("filters[$or][0][title][$containsi]", search);
      params.append("filters[$or][1][description][$containsi]", search);
    }

    if (category?.trim()) {
      params.append("filters[product_category][slug][$eq]", category);
    }

    if (minPrice != null) {
      params.append("filters[price][$gte]", String(minPrice));
    }
    if (maxPrice != null) {
      params.append("filters[price][$lte]", String(maxPrice));
    }

    if (minRating != null) {
      params.append("filters[rating][$gte]", String(minRating));
    }

    const url = `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/products?${params.toString()}`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error(`Strapi error: ${res.status}`);

    const json = await res.json();
    return json ?? { data: [], meta: null };
  } catch (err) {
    console.error("Error fetching products:", err);
    return { data: [], meta: null };
  }
}

export async function getProductBySlug(slug?: string) {
  if (!slug) {
    console.warn("getProductBySlug called without slug");
    return null;
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/products?filters[slug][$eq]=${encodeURIComponent(
        slug
      )}&populate=*`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.error("Failed to fetch product:", res.status, res.statusText);
      return null;
    }

    const { data } = await res.json();
    return data?.[0] ?? null;
  } catch (err) {
    console.error("Error fetching product:", err);
    return null;
  }
}
