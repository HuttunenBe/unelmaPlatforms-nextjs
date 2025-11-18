import BlogSearchAndList from "@/components/Blog/BlogSearchAndList";
import PaginationControls from "@/components/Common/Pagination/PaginationControls";
import { getBlogCategories, getBlogPosts } from "@/lib/strapi/blogs";

interface BlogPageProps { searchParams: Promise<{ page?: string; search?: string; category?: string; tag?: string }>; }

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const search = params.search || "";
  const category = params.category || "";
  const tag = params.tag || "";

  const { data: blogs, meta } = await getBlogPosts(
    page,
    5,
    search,
    category,
    tag
  );

  const categories = await getBlogCategories();
  const pagination = meta?.pagination;

  return (
    <div className="pt-[140px] md:pt-40 min-h-screen bg-[#0A1A27]">
      <BlogSearchAndList
        initialBlogs={blogs}
        strapiUrl={process.env.NEXT_PUBLIC_STRAPI_URL || ""}
        initialSearch={search}
        categories={categories}
        initialCategory={category}
        initialTag={tag}
      />

      {pagination && <PaginationControls pagination={pagination} />}
    </div>
  );
}

 