'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import {
  showErrorMessage,
  showSuccessMessage,
  Theme,
} from '@/components/Common/SweetAlert/SweetAlert';
import Swal from 'sweetalert2';
import { useTranslations } from 'next-intl';

export default function DeleteReviewButton({
  reviewId,
  productId,
}: {
  reviewId: string;
  productId?: string;
}) {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();
  const t = useTranslations('Reviews');

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: t('confirmTitle'),
      text: t('confirmText'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: t('confirmDelete'),
      cancelButtonText: t('cancel'),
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

      showSuccessMessage(t('deletedTitle'), t('deletedMessage'));

      router.refresh();
    } catch (err) {
      console.error(err);
      showErrorMessage(t('errorTitle'), t('errorMessage'));
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex justify-center">
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="flex w-40 items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white text-primary border border-primary transition cursor-pointer disabled:opacity-50"
      >
        {isPending && (
          <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin" />
        )}
        {t('deleteReview')}
      </button>
    </div>
  );
}
