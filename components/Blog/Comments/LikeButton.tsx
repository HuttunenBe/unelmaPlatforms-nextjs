'use client';

import { useState, useEffect, useTransition } from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';
import { BsHeartFill } from 'react-icons/bs';
import {
  likeCommentAction,
  getCommentLikeCount,
  getCommentLikesAction,
} from '@/lib/actions/comments.actions';

interface LikeButtonProps {
  commentId: string;
  onToggle?: (liked: boolean) => void;
}

export default function LikeButton({ commentId, onToggle }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const { likedByUser } = await getCommentLikesAction(commentId);
        setLiked(likedByUser);

        const count = await getCommentLikeCount(commentId);
        setLikeCount(count);
      } catch (error) {
        console.error(error);
      }
    };

    fetchLikes();
  }, [commentId]);

  const handleClick = () => {
    startTransition(async () => {
      try {
        const result = await likeCommentAction(commentId);
        if (result.success) {
          setLiked(result.liked!);
          setLikeCount(prev => (result.liked ? prev + 1 : prev - 1));
          if (onToggle) onToggle(result.liked!);
        }
      } catch (err) {
        console.error(err);
      }
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="transition text-gray-400 hover:text-red-500 flex items-center gap-1 cursor-pointer"
    >
      {liked ? <BsHeartFill className="w-5 h-5 text-red-500" /> : <HeartIcon className="w-5 h-5" />}
      <span className="text-sm">{likeCount}</span>
    </button>
  );
}
