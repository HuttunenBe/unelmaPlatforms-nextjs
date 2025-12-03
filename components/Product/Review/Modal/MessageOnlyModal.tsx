'use client';

import BaseModal from './BaseModal';

export default function MessageOnlyModal({
  isOpen,
  onClose,
  message,
}: {
  isOpen: boolean;
  onClose: () => void;
  message: React.ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <BaseModal isOpen={isOpen} onClose={onClose}>
      <div className="text-gray-700 mb-6">{message}</div>

      <button
        onClick={onClose}
        className="mt-2 w-full py-3 rounded-lg bg-primary text-white hover:bg-[#1d6184] transition cursor-pointer"
      >
        Close
      </button>
    </BaseModal>
  );
}
