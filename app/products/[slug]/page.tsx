import { getProductBySlug, getPurchaseStatus } from "@/lib/strapi/products";
import ProductReviewSection from "@/components/Product/Review/ProductReviewSection";
import ProductHeader from "@/components/Product/ProductPage/ProductHeader";
import ProductDetails from "@/components/Product/ProductPage/ProductDetails";
import RelatedProducts from "@/components/Product/ProductPage/RelatedProducts";
import { checkExistingReview, getReviewsByProductId } from "@/lib/strapi/reviews";


export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const purchaseInfo = await getPurchaseStatus(product.documentId);
  const existingReviewInfo = await checkExistingReview(product.documentId);

  console.log("EXISTING REVIEW IS ", existingReviewInfo)

  const reviews = await getReviewsByProductId(product.documentId)


  if (!product)
    return <p className="text-center text-gray-600 m-10">Product not found</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <ProductHeader product={product} />
      <ProductDetails product={product} />
      <ProductReviewSection 
        reviews={reviews}
        product={product} 
        purchaseInfo={purchaseInfo}
        existingReviewInfo={existingReviewInfo}
      />
      {/* commented out for sprint review, because is not properly implemented yet */}
      {/* <RelatedProducts currentProductId={product.id} /> */}
    </div>
  );
}


