'use client';

import { Theme } from "@/components/Common/SweetAlert/SweetAlert";
import { deleteCommentAction } from "@/lib/actions/comments.actions";
import { useTransition } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useTranslations } from 'next-intl';
import Swal from "sweetalert2";

export default function DeleteButton({ commentId }: { commentId: string }) {
  const [isPending, startTransition] = useTransition();
  const t = useTranslations('Comments');

  const handleDelete = async () => {
  const result = await Swal.fire({
        title: "Are you sure?",
        text: "This will permanently delete your comment.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it",
        cancelButtonText: "Cancel",
        ...Theme,
      });
  
  if (!result.isConfirmed) return;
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
