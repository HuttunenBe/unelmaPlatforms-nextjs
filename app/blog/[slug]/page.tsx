import {
  getBlogBySlug,
  getCommentsByBlogId,
  getNextBlog,
  getPrevBlog,
} from '@/lib/strapi/blogs';
import Image from 'next/image';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import BlogTags from '@/components/Blog/Tags/BlogTags';
import CommentList from '@/components/Blog/Comments/CommentList';

import { UserIcon, CalendarIcon, TagIcon } from '@heroicons/react/24/outline';
import { getTranslations } from 'next-intl/server';

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;

  const t = await getTranslations('Blogs');

  const blog = await getBlogBySlug(slug);
  if (!blog) {
    return (
      <p className="text-center text-gray-600 m-10">{t('blogNotFound')}</p>
    );
  }

  const imageUrl =
    blog.image?.url && !blog.image.url.startsWith('/')
      ? `${blog.image.url}`
      : '/blog_placeholder.webp';

  const comments = await getCommentsByBlogId(blog?.documentId);
  const prevBlog = await getPrevBlog(blog.publishedAt);
  const nextBlog = await getNextBlog(blog.publishedAt);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 sm:py-16 pb-20">
      {blog.publishedAt && (
        <p className="flex items-center justify-center gap-2 text-sm text-white-shade-70 mb-2">
          <CalendarIcon className="w-4 h-4" />
          {new Date(blog.publishedAt).toLocaleDateString(locale)}
        </p>
      )}

      <h1 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight text-center">
        {blog.title}
      </h1>

      {blog.image?.url && (
        <div className="mb-6 overflow-hidden shadow-sm">
          <Image
            src={imageUrl}
            alt={blog.image.alternativeText || blog.title}
            width={1200}
            height={700}
            unoptimized
            className="w-full h-auto"
          />
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-5 text-sm text-[#8E8B8B] mb-8">
        <span className="flex items-center gap-1">
          <UserIcon className="w-4 h-4" />
          {blog.author?.name || t('unknownAuthor')}
        </span>

        <span className="flex items-center gap-1">
          <TagIcon className="w-4 h-4" />
          {blog.category?.name || t('uncategorized')}
        </span>
      </div>

      <div className="flex justify-center mb-10">
        <BlogTags tags={blog.tags} />
      </div>

      <article className="text-sm md:text-base prose prose-gray max-w-none mb-12 text-[#0E2839] mx-auto">
        {Array.isArray(blog.content) ? (
          <BlocksRenderer content={blog.content} />
        ) : (
          <p>{blog.content || t('noContent')}</p>
        )}
      </article>

      <section className="text-xs md:text-base flex justify-between my-20 pt-10 border-t border-gray-200">
        <div className="flex-1">
          {prevBlog && (
            <a
              href={`/${locale}/blog/${prevBlog.slug}`}
              className="hover:underline"
            >
              {t('prevPost')} {prevBlog.title}
            </a>
          )}
        </div>

        <div className="flex-1 text-right">
          {nextBlog && (
            <a
              href={`/${locale}/blog/${nextBlog.slug}`}
              className="hover:underline"
            >
              {nextBlog.title} {t('nextPost')}
            </a>
          )}
        </div>
      </section>

      <section>
        <h3 className="text-center text-xl">{t('commentsTitle')}</h3>
        <CommentList comments={comments} blogId={blog.documentId} />
      </section>
    </div>
  );
}
