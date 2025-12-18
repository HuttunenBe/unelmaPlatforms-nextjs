'use client';

import BackToTopButton from '@/components/Common/BackToTopButton/BackToTopButton';
import Chatbot from '@/components/Chatbot/Chatbot';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-20 flex flex-col gap-4 items-end">
      <BackToTopButton />

      <div data-keep-mobile-menu-open>
        <Chatbot />
      </div>
    </div>
  );
}
