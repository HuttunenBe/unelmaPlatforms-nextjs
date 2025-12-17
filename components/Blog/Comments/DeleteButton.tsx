'use client';

import { deleteCommentAction } from "@/lib/actions/comments.actions";
import { useTransition } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function DeleteButton({ commentId }: { commentId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(() => {
      deleteCommentAction(commentId);
    });
  };

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-2 hover:text-red-600 transition cursor-pointer disabled:opacity-50"
      disabled={isPending}
    >
      {isPending && <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin text-red-500" />}
      {isPending ? 'Deleting...' : 'Delete'}
    </button>
  );
}
