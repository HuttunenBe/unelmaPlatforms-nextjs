import Image from "next/image";
import Link from "next/link";
import { Blog } from "@/types/blog.types";

export default function BlogPostCard({ post, strapiUrl }: { post: Blog; strapiUrl: string }) {
  return (
    <div key={post.id} className="border-b border-gray-200 pb-6">
      <h2 className="text-xl font-medium mb-2">{post.title}</h2>

      {post.image?.url && (
        <div className="mb-3">
          <Image
            width={600}
            height={400}
            alt={post.title}
            src={`${strapiUrl}${post.image.url}`}
            unoptimized
            className="rounded-md w-full h-auto object-cover"
          />
        </div>
      )}

      <p className="text-gray-700 mb-2">{post.excerpt}</p>

      <div className="text-sm text-gray-500 space-x-2 mb-3">
        <span>{post.author?.name || "Unknown Author"}</span>
        <span>{post.category?.name || "Uncategorized"}</span>
        <span>
          {post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString()
            : "Unknown date"}
        </span>
      </div>

      <Link href={`/blog/${post.slug}`} className="text-blue-600 hover:underline text-sm">
        Read more →
      </Link>
    </div>
  );
}
