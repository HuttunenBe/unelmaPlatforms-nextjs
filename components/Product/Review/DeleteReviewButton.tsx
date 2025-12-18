'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { showErrorMessage, showSuccessMessage, Theme } from '@/components/Common/SweetAlert/SweetAlert';
import Swal from 'sweetalert2';

export default function DeleteReviewButton({
  reviewId,
  productId,
}: {
  reviewId: string;
  productId?: string;
}) {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete your review.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      ...Theme,
    });

    if (!result.isConfirmed) return;

    setIsPending(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, productDocumentId: productId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete review.');

      showSuccessMessage("Deleted!", "Your review has been deleted.");
      router.refresh();
    } catch (err) {
      console.error(err);
      showErrorMessage("Oops!", "Failed to delete review.");
    } finally {
      setIsPending(false);
    }
  };


  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-700 text-white transition cursor-pointer w-full disabled:opacity-50"
    >
      {isPending && <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin" />}
      Delete review
    </button>
  );
}
