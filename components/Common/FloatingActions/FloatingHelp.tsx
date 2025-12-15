'use client';

import HelpWidget from '@/components/Common/FloatingActions/HelpWidget';

export default function FloatingHelp() {
  return (
    <div className="fixed top-1/2 right-6 -translate-y-1/2 z-40">
      <HelpWidget />
    </div>
  );
}
