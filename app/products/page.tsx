import ProductSearchAndList from "@/components/Product/ProductSearchAndList";
import {
  getProducts,
  getProductCategories,
  getCurrentMaxPrice,
} from "@/lib/strapi/products";

interface ProductPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    minRating?: string;
  }>;
}

export default async function ProductPage({ searchParams }: ProductPageProps) {
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const search = params.search || "";
  const category = params.category || "";
  const minPrice = params.minPrice ? Number(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
  const minRating = params.minRating ? Number(params.minRating) : undefined;

  const { data: products } = await getProducts(
    page,
    6,
    search,
    category,
    minPrice,
    maxPrice,
    minRating
  );

  const maxProductPrice = await getCurrentMaxPrice();

  const categories = await getProductCategories();

  return (
    <div className="pt-[140px] md:pt-40 min-h-screen bg-[#0A1A27]">
      <ProductSearchAndList
        initialProducts={products}
        strapiUrl={process.env.NEXT_PUBLIC_STRAPI_URL || ""}
        categories={categories}
        initialSearch={search}
        initialCategory={category}
        initialMinPrice={minPrice}
        initialMaxPrice={maxPrice}
        initialMinRating={minRating}
        maxValue={maxProductPrice}
      />
    </div>
  );
}