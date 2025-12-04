import { getBlogBySlug, getCommentsByBlogId, getNextBlog, getPrevBlog } from "@/lib/strapi/blogs";
import Image from "next/image";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import BlogTags from "@/components/Blog/Tags/BlogTags";
import CommentList from "@/components/Blog/Comments/CommentList";

import {
  UserIcon,
  CalendarIcon,
  TagIcon,
} from "@heroicons/react/24/outline";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  const comments = await getCommentsByBlogId(blog?.documentId);

  const prevBlog = await getPrevBlog(blog.publishedAt);
  const nextBlog = await getNextBlog(blog.publishedAt);


  if (!blog)
    return (
      <p className="text-center text-gray-600 m-10">
        Blog not found
      </p>
    );

  return (
      <div className="max-w-3xl pb-16 mx-auto px-4 py-8 sm:py-12">

        {blog.image?.url && (
          <div className="mb-6 overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${blog.image.url}`}
              alt={blog.image.alternativeText || blog.title}
              width={900}
              height={600}
              unoptimized
              className="
                w-full h-auto object-cover 
                rounded-2xl transition-transform duration-300 
                hover:scale-[1.02]
              "
            />
          </div>
        )}

        <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          {blog.title}
        </h1>

        <div className="flex flex-wrap gap-5 text-sm text-[#8E8B8B] mb-8">

          <span className="flex items-center gap-1">
            <UserIcon className="w-4 h-4" />
            {blog.author?.name || "Unknown"}
          </span>

          <span className="flex items-center gap-1">
            <TagIcon className="w-4 h-4" />
            {blog.category?.name || "Uncategorized"}
          </span>

          <span className="flex items-center gap-1">
            <CalendarIcon className="w-4 h-4" />
            {new Date(blog.publishedAt).toLocaleDateString()}
          </span>

        </div>

        <BlogTags tags={blog.tags} className="mb-10" />

        <article className="prose prose-gray max-w-none mb-12 text-[#0E2839]">
          {Array.isArray(blog.content) ? (
            <BlocksRenderer content={blog.content} />
          ) : (
            <p>{blog.content || "No content available."}</p>
          )}
        </article>

        <section className="flex justify-between my-20 pt-10 border-t border-gray-200">
          <div className="flex-1">
            {prevBlog && (
              <a
                href={`/blog/${prevBlog.slug}`}
                className="hover:underline"
              >
                ← {prevBlog.title}
              </a>
            )}
          </div>

          <div className="flex-1 text-right">
            {nextBlog && (
              <a
                href={`/blog/${nextBlog.slug}`}
                className="hover:underline"
              >
                {nextBlog.title} →
              </a>
            )}
          </div>
        </section>


        <section>
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            Comments
          </h3>
          <CommentList comments={comments} blogId={blog.id} />
        </section>

      </div>
  );
}

