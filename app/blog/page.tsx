import { getBlogPosts } from '@/lib/strapi';
import BlogSearchAndList from '@/components/Blog/BlogSearchAndList';
import type { Blog } from '@/types/blog.types';
import Image from 'next/image';
 
export default async function BlogPage() {
  const blogs = await getBlogPosts();
 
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
 
      <h1>Blog</h1>
      {blogs.map((b: Blog) => (
        <div key={b.id}>
          <h2>{b.title}</h2>
          {b.image?.url && (
            <Image
              width={100}
              height={100}
              alt={b.title}
              src={`${process.env.STRAPI_URL}${b.image.url}`}
              unoptimized
            />
          )}
          <p>{b.excerpt}</p>
          <p>Author: {b.author?.name || 'Unknown'}</p>
          <p>Category: {b.category?.name || 'Uncategorized'}</p>
          <p>
            Published:{' '}
            {b.publishedDate
              ? new Date(b.publishedDate).toLocaleDateString()
              : 'Unknown'}
          </p>
          <a href={`/blog/${b.slug}`}>Read more</a>
        </div>
      ))}
    </div>
  );
}
 
 