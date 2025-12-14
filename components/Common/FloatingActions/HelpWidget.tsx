'use client';

import { useEffect, useRef, useState } from 'react';
import { XMarkIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/solid';

type HelpWidgetProps = {
  phone?: string;
  subscribeTargetId?: string;
  twoStepOpen?: boolean;
};

export default function HelpWidget({
  phone = '+358401234567',
  subscribeTargetId = 'newsletter-signup',
}: HelpWidgetProps) {
  const [isVisible, setIsVisible] = useState(false);

  const [expanded, setExpanded] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const wrapRef = useRef<HTMLDivElement | null>(null);

  const closeAll = () => {
    setMenuOpen(false);
    setExpanded(false);
  };

  {
    /* TIMER*/
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setExpanded(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isVisible]);

  {
    /* ON ESC, YEP IT WORKS TOO */
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const scrollToNewsletter = () => {
    const el = document.getElementById(subscribeTargetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeAll();
  };

  const onCtaClick = () => {
    setExpanded(true);
    setMenuOpen(true);
  };

  const WIDGET_WIDTH = 'w-56';

  const ACTION_BTN = `
    w-full
    px-5 py-3
    rounded-2xl
    flex items-center gap-2
    text-sm
    transition
  `;

  if (!isVisible) return null;

  return (
    <div ref={wrapRef} className={`relative ${WIDGET_WIDTH}`}>
      {/* COLLAPSE */}
      {!expanded && (
        <div className="flex justify-end">
          <button
            onClick={() => setExpanded(true)}
            aria-label="Open help"
            className="
              h-12 w-12 rounded-full
              bg-primary text-white
              shadow-lg
              hover:bg-[#1d6184]
              hover:scale-110
              transition
              grid place-items-center
              cursor-pointer
              text-xl font-bold
            "
          >
            ?
          </button>
        </div>
      )}

      {/* EXPANDED */}
      {expanded && (
        <div className="relative flex flex-col items-end">
          {/* CLOSE BUTTON */}
          <button
            onClick={closeAll}
            aria-label="Close help"
            className="
              mb-2
              h-9 w-9 rounded-full
              bg-primary text-white
              shadow-lg
              hover:bg-[#1d6184]
              transition
              grid place-items-center
              cursor-pointer
            "
          >
            <XMarkIcon className="w-5 h-5" />
          </button>

          {/* CTA */}
          <button
            onClick={onCtaClick}
            aria-expanded={menuOpen}
            aria-label="Need help"
            className={`
              ${WIDGET_WIDTH}
              px-5 py-3
              rounded-2xl
              bg-primary
              text-white
              font-semibold
              shadow-2xl
              hover:bg-[#1d6184]
              transition
              flex items-center justify-center
              cursor-pointer
            `}
          >
            Need help?
          </button>

          {/* DROP */}
          {menuOpen && (
            <div
              className={`
                absolute
                top-[5.8rem]
                right-0
                ${WIDGET_WIDTH}
                rounded-2xl
                bg-white/95
                backdrop-blur
                border border-black/10
                shadow-2xl
                overflow-hidden
                z-40
              `}
            >
              <a
                href={`tel:${phone}`}
                onClick={closeAll}
                className={`
                  md:hidden
                  ${ACTION_BTN}
                  text-gray-800
                  hover:bg-gray-100
                `}
              >
                <PhoneIcon className="w-5 h-5" />
                Call us
              </a>

              <button
                onClick={scrollToNewsletter}
                className={`
                  ${ACTION_BTN}
                  text-gray-800
                  hover:bg-gray-100
                `}
              >
                <EnvelopeIcon className="w-5 h-5" />
                Send us a request
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
