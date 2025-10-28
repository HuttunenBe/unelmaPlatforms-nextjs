import { getBlogPosts } from "@/lib/strapi";
import Image from "next/image";
import type { Blog } from "@/types/blog.types";

export default async function BlogPage() {
  const blogs = await getBlogPosts();

  console.log(blogs)
  return (
    <div>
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
              // unoptimized={true} should be removed in prod
              // right now it allows to fetch image from localhost
              unoptimized={true}
            />
          )}
          <p>{b.excerpt}</p>
          <p>{b.author?.name}</p>
          <p>{b.category?.name}</p>
          <p className="text-sm text-gray-500">
            Published: {new Date(b.publishedDate).toLocaleDateString()}
          </p>
          <a href={`/blog/${b.slug}`}>Read more</a>
        </div>
      ))}
    </div>
  );
}

// Features: Categories? Search? ?Paginaton?
