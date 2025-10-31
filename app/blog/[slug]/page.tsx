import { getBlogBySlug } from "@/lib/strapi"
import Image from "next/image"

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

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
    </div>
  );
}