import { getBlogPosts } from '@/lib/strapi';
import BlogSearchAndList from '@/components/Blog/BlogSearchAndList';
import PaginationControls from '@/components/BlogPage/Pagination/PaginationControls';

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;

  const { data: blogs, meta } = await getBlogPosts(page, 5);
  const pagination = meta?.pagination;

  if (!blogs.length) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Blog</h1>
        <p>Failed to fetch blogs.</p>
      </div>
    );
  }

  return (
    <div>
      <BlogSearchAndList
        initialBlogs={blogs}
        strapiUrl={process.env.STRAPI_URL || ''}
      />

      {pagination && <PaginationControls pagination={pagination} />}
    </div>
  );
}
