"use client";

import { deleteCommentAction } from "@/lib/actions/comments.actions";
import { useTransition } from "react";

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
      className="hover:text-red-600 transition cursor-pointer"
      disabled={isPending}
    >
      Delete
    </button>
  );
}
