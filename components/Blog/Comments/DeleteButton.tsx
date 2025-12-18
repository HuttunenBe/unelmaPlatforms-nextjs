'use client';

import { deleteCommentAction } from "@/lib/actions/comments.actions";
import { useTransition } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useTranslations } from 'next-intl';

export default function DeleteButton({ commentId }: { commentId: string }) {
  const [isPending, startTransition] = useTransition();
  const t = useTranslations('Comments');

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
      {isPending && (
        <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin text-red-500" />
      )}
      {isPending ? t('deleting') : t('delete')}
    </button>
  );
}
