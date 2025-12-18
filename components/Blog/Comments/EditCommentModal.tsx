'use client';

import { editCommentAction } from '@/lib/actions/comments.actions';
import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';

interface EditCommentModalProps {
  commentId: string;
  initialContent: string;
  onClose: () => void;
}

export default function EditCommentModal({
  commentId,
  initialContent,
  onClose,
}: EditCommentModalProps) {
  const [content, setContent] = useState(initialContent);
  const [isPending, startTransition] = useTransition();
  const t = useTranslations('Comments');

  const handleSave = () => {
    startTransition(async () => {
      await editCommentAction(commentId, content);
      onClose();
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-full max-w-md rounded-lg p-4 shadow-lg">
        <h3 className="text-lg font-semibold mb-2">
          {t('editComment')}
        </h3>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          className="w-full border rounded-md p-2 text-sm"
        />

        <div className="mt-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            {t('cancel')}
          </button>

          <button
            onClick={handleSave}
            disabled={isPending}
            className="bg-primary px-4 py-1.5 rounded-md text-white text-sm disabled:opacity-50 cursor-pointer"
          >
            {isPending ? t('saving') : t('save')}
          </button>
        </div>
      </div>
    </div>
  );
}
