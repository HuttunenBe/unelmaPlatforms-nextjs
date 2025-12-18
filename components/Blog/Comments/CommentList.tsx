'use client';

import { CommentItem } from '@/types/comment.types';
import Comment from './Comment';
import CommentForm from './CommentForm';
import { useTranslations } from 'next-intl';

interface CommentListProps {
  comments: CommentItem[];
  blogId: string;
}

export default function CommentList({ comments, blogId }: CommentListProps) {
  const t = useTranslations('Blogs');

  console.log(comments)

  return (
    <section className="mt-12 max-w-2xl mx-auto">
      <div className="bg-gray-light px-6 py-6 rounded-md">
        <div className="max-h-90 overflow-y-auto divide-y divide-gray-200">
          {comments.length === 0 && (
            <p className="py-4 text-sm text-gray-500 text-center">
              {t('noComments')}
            </p>
          )}

          {comments.map(item => (
           <Comment
              key={item.id}
              id={item.documentId}
              content={item.content}
              createdAt={item.createdAt}
              author={item.author?.username ?? t('anonymousAuthor')}
              authorEmail={item.author?.email}
              avatar={item?.author?.avatar?.url}
            />
          ))}
        </div>
      </div>

      <CommentForm blogId={blogId} />
    </section>
  );
}
