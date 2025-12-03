'use client';

import BaseModal from './BaseModal';
import Link from 'next/link';

export default function MessageOnlyModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <BaseModal isOpen={isOpen} onClose={onClose}>
      <p className="mb-4 text-gray-700">
        Only verified buyers can leave reviews. This helps everyone trust that
        the reviews are genuine and useful.
      </p>
      <p className="mb-6 text-gray-700">
        If you’d like to share your experience, please{' '}
        <Link
          href="/register"
          className="text-primary font-medium hover:text-primary-shade-20"
        >
          sign up
        </Link>{' '}
        or{' '}
        <Link
          href="/login"
          className="text-primary font-medium hover:text-primary-shade-20"
        >
          log in
        </Link>{' '}
        first. We’d love to hear your thoughts once you’ve purchased the product!
      </p>

      <button
        onClick={onClose}
        className="mt-2 w-full py-3 rounded-lg bg-primary text-white hover:bg-[#1d6184] transition cursor-pointer"
      >
        Close
      </button>
    </BaseModal>
  );
}

