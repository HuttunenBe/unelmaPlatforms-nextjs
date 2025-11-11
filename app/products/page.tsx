import { getProducts, getProductCategories } from "@/lib/strapi/products";
import ProductList from "@/components/Product/ProductList";

interface ProductPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    minRating?: string;
  }>;
}

export default async function ProductPage({ searchParams }: ProductPageProps) {
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const category = params.category || "";
  const minPrice = params.minPrice ? Number(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
  const minRating = params.minRating ? Number(params.minRating) : undefined;

  const { data: products } = await getProducts(
    page,
    6,
    category,
    minPrice,
    maxPrice,
    minRating
  );

  const categories = await getProductCategories();

  return (
    <div className="m-10">
      <ProductList
        initialProducts={products}
        strapiUrl={process.env.NEXT_PUBLIC_STRAPI_URL || ""}
        categories={categories}
        initialCategory={category}
        initialMinPrice={minPrice}
        initialMaxPrice={maxPrice}
        initialMinRating={minRating}
      />
    </div>
  );
}
