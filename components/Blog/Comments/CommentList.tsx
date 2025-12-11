'use client';

import {CommentItem} from '@/types/comment.types';
import Comment from './Comment';
import CommentForm from './CommentForm';
import {useTranslations} from 'next-intl';

interface CommentListProps {
  comments: CommentItem[];
  blogId: string;
}

export default function CommentList({comments, blogId}: CommentListProps) {
  const t = useTranslations('Blogs');

  return (
    <div className="space-y-4">
      {comments.length === 0 && (
        <p className="text-gray-600">
          {t('noComments')}
        </p>
      )}

      {comments.map((item: CommentItem) => (
        <Comment
          key={item.id}
          content={item.content}
          createdAt={item.createdAt}
          author={item.users_permissions_user?.username ?? t('anonymousAuthor')}
        />
      ))}

      <CommentForm blogId={blogId} />
    </div>
  );
}
