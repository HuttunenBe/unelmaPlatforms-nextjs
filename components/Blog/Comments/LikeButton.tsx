'use client';

import { useState, useEffect } from 'react';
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
  const [isPending, setIsPending] = useState(false);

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

  const handleClick = async () => {
    if (isPending) return;

    setIsPending(true);

    const optimisticLiked = !liked;
    setLiked(optimisticLiked);
    setLikeCount(prev => prev + (optimisticLiked ? 1 : -1));
    if (onToggle) onToggle(optimisticLiked);

    try {
      const result = await likeCommentAction(commentId);

      if (!result.success) {
        setLiked(liked);
        setLikeCount(prev => prev + (liked ? 1 : -1) * -1);
        if (onToggle) onToggle(liked);
      }
    } catch (err) {
      console.error(err);
      setLiked(liked);
      setLikeCount(prev => prev + (liked ? 1 : -1) * -1);
      if (onToggle) onToggle(liked);
    } finally {
      setIsPending(false);
    }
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
