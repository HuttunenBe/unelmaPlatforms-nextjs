'use client';

import { useSession } from 'next-auth/react';
import { CommentProps } from '@/types/comment.types';
import { useState } from 'react';
import DeleteButton from './DeleteButton';
import LikeButton from './LikeButton';
import EditCommentModal from './EditCommentModal';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function Comment({
  id,
  content,
  author,
  createdAt,
  avatar,
  authorEmail,
}: CommentProps & { id: string; authorEmail?: string; avatar?: string }) {
  const { data: session } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const t = useTranslations('Comments');

  const isAuthor = session?.user?.email === authorEmail;

  return (
    <>
      <div className="flex gap-4 p-4">
        <div className="shrink-0">
          {avatar ? (
            <Image
              width={10}
              height={10}
              src={avatar}
              alt={author ?? t('avatarAlt')}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary-shade-20 flex items-center justify-center text-sm font-medium text-white">
              {author?.[0]?.toUpperCase() ?? 'A'}
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-900">
              {author || t('anonymous')}
            </p>
            <span className="text-xs text-gray-400">
              {new Date(createdAt).toLocaleDateString()}
            </span>
          </div>

          <p className="mt-1 text-gray-700 leading-relaxed">{content}</p>

          <div className="mt-3 flex gap-4 text-sm text-gray-500 items-center">
            <LikeButton commentId={id} />

            {isAuthor && (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="hover:text-gray-700 transition cursor-pointer"
                >
                  {t('edit')}
                </button>
                <DeleteButton commentId={id} />
              </>
            )}
          </div>
        </div>
      </div>

      {isEditing && (
        <EditCommentModal
          commentId={id}
          initialContent={content}
          onClose={() => setIsEditing(false)}
        />
      )}
    </>
  );
}
