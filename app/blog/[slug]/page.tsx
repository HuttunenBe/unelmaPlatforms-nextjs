import { getBlogBySlug, getCommentsByBlogId } from "@/lib/strapi/blogs";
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
  const comments = await getCommentsByBlogId(blog?.id);

  if (!blog)
    return (
      <p className="text-center text-gray-600 m-10">
        Blog not found
      </p>
    );

  return (
    <div
      className="
        bg-white 
        pt-[140px] md:pt-40 
        min-h-screen 
        text-[#0E2839]
      "
    >
      <div className="max-w-3xl mx-auto px-4 pb-16">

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

        <section>
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            Comments
          </h3>
          <CommentList comments={comments} blogId={blog.id} />
        </section>

      </div>
    </div>
  );
}

