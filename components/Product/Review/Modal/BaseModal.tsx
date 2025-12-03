'use client';
import { ReactNode } from 'react';
import { XMarkIcon } from '@heroicons/react/24/solid';

export default function BaseModal({
  isOpen,
  onClose,
  children,
  maxWidth = 'max-w-lg',
}: {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
      <div
        className={`bg-white/90 p-8 backdrop-blur-sm rounded-lg border border-white-shade-30 shadow-xl w-full ${maxWidth} relative`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-primary-shade-70 cursor-pointer"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        {children}
      </div>
    </div>
  );
}
