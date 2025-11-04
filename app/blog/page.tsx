import { getBlogPosts } from "@/lib/strapi";
import BlogSearchAndList from "@/components/Blog/BlogSearchAndList";
import PaginationControls from "@/components/BlogPage/Pagination/PaginationControls";

interface BlogPageProps {
  searchParams: Promise<{ page?: string; search?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const search = params.search || "";

  const { data: blogs, meta } = await getBlogPosts(page, 5, search);
  const pagination = meta?.pagination;

  return (
    <div>
      <BlogSearchAndList
        initialBlogs={blogs}
        strapiUrl={process.env.STRAPI_URL || ""}
        initialSearch={search}
      />
      {pagination && <PaginationControls pagination={pagination} />}
    </div>
  );
}
 
 