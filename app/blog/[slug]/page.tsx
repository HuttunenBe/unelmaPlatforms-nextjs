import { getBlogBySlug, getCommentsByBlogId } from "@/lib/strapi/blogs";
import Image from "next/image";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import BlogTags from "@/components/Blog/Tags/BlogTags";
import CommentList from "@/components/Blog/Comments/CommentList";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  const comments = await getCommentsByBlogId(blog?.id);

  if (!blog) return <p className="text-center text-gray-600 m-10">Blog not found</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {blog.image?.url && (
        <Image
          src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${blog.image.url}`}
          alt={blog.image.alternativeText || blog.title}
          width={800}
          height={500}
          unoptimized
          className="rounded-lg mb-6 w-full h-auto object-cover shadow-sm"
        />
      )}

      <h1 className="text-3xl font-semibold mb-3 text-gray-800">{blog.title}</h1>

      <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-6">
        <span>Author: {blog.author?.name || "Unknown"}</span>
        <span>Category: {blog.category?.name || "Uncategorized"}</span>
        <span>Published: {new Date(blog.publishedAt).toLocaleDateString()}</span>
      </div>

      <BlogTags tags={blog.tags} className="mb-8" />

      <article className="prose prose-gray max-w-none mb-10">
        {Array.isArray(blog.content) ? (
          <BlocksRenderer content={blog.content} />
        ) : (
          <p className="text-gray-700">{blog.content || "No content available."}</p>
        )}
      </article>

      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Comments</h3>
        <CommentList comments={comments} blogId={blog.id} />
      </section>
    </div>
  );
}
