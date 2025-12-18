'use client';

import { usePathname } from 'next/navigation';
import HelpWidget from '@/components/Common/FloatingActions/HelpWidget';

export default function FloatingHelp() {
  const pathname = usePathname();

  const isContactPage = /\/contact(\/|$)/.test(pathname);

  if (isContactPage) return null;

  return (
    <div
      data-keep-mobile-menu-open
      className="fixed top-1/2 right-6 -translate-y-1/2 z-40"
    >
      <HelpWidget />
    </div>
  );
}
