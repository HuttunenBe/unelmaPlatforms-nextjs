import CommentList from "@/components/BlogPage/Comments/CommentList"
import { getBlogBySlug, getCommentsByBlogId } from "@/lib/strapi"
import Image from "next/image"

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  const comments = await getCommentsByBlogId(blog.id);

  if (!blog) return <p>Blog not found</p>
  console.log(blog.content)
  return (
    <div >

      {blog.image?.url && (
        <Image
          src={`${process.env.STRAPI_URL}${blog.image.url}`}
          alt={blog.image.alternativeText || blog.title}
          width={300}
          height={300}
          unoptimized
        />
      )}
      <p className="text-sm text-gray-500">Author: {blog.author?.name}</p>
      <p className="text-sm text-gray-500">Category: {blog.category?.name}</p>
       <p className="text-sm text-gray-500">
        Published: {new Date(blog.publishedDate).toLocaleDateString()}
      </p>

      <h3 className="mt-6 font-semibold">Comments</h3>
      <CommentList comments={comments} blogId={blog.id}/>
    </div>
  );
}