'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const STORAGE_KEY = 'christmasModalDismissed_session_v1';
const TARGET_ID = 'newsletter-signup';
const ANIMATION_DURATION = 200;

export default function ChristmasModal() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isHome =
    pathname === '/' || pathname?.split('/').filter(Boolean).length === 1;

  useEffect(() => {
    if (!isHome) return;

    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) {
        setOpen(true);
        requestAnimationFrame(() => setVisible(true));
      }
    } catch {
      setOpen(true);
      requestAnimationFrame(() => setVisible(true));
    }
  }, [isHome]);

  useEffect(() => {
    if (!open) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open]);

  const close = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}

    setVisible(false);
    setTimeout(() => setOpen(false), ANIMATION_DURATION);
  };

  const handleSubscribe = () => {
    close();

    setTimeout(() => {
      router.push(`${pathname}#${TARGET_ID}`);

      setTimeout(() => {
        history.replaceState(null, '', pathname);
      }, 800);
    }, 60);
  };

  if (!open || !isHome) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Christmas offer"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <button
        aria-label="Close modal"
        onClick={close}
        className={`
          absolute inset-0 bg-black/60
          transition-opacity duration-${ANIMATION_DURATION}
          ${visible ? 'opacity-100' : 'opacity-0'}
        `}
      />

      {/* MODAL */}
      <div
        className={`
          relative w-[960px] max-w-[95vw]
          overflow-hidden rounded-sm shadow-2xl
          transform transition-all duration-${ANIMATION_DURATION}
          ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
        `}
      >
        {/* CLOSE */}
        <button
          onClick={close}
          aria-label="Close"
          className="group absolute right-6 top-6 z-20 block h-14 w-14 overflow-hidden bg-transparent outline-none"
        >
          <span
            className="
      pointer-events-none absolute inset-[7px] rounded-full
      border-4 border-white
      transition-[opacity,transform]
      [transition-duration:400ms,500ms]
      [transition-timing-function:cubic-bezier(0.77,0,0.175,1)]
      [transition-delay:80ms,80ms]
      group-hover:opacity-0 group-hover:scale-[0.7]
      group-focus-visible:opacity-0 group-focus-visible:scale-[0.7]
      group-hover:[transition-delay:0ms,0ms]
      group-focus-visible:[transition-delay:0ms,0ms]
      group-hover:[transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)]
      group-focus-visible:[transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)]
    "
          />

          <span
            className="
      pointer-events-none absolute inset-[7px] rounded-full
      border-4 border-primary
      opacity-0 scale-[1.3]
      transition-[opacity,transform]
      [transition-duration:400ms,500ms]
      [transition-timing-function:cubic-bezier(0.165,0.84,0.44,1)]
      group-hover:opacity-100 group-hover:scale-100
      group-focus-visible:opacity-100 group-focus-visible:scale-100
      group-hover:[transition-timing-function:cubic-bezier(0.455,0.03,0.515,0.955)]
      group-focus-visible:[transition-timing-function:cubic-bezier(0.455,0.03,0.515,0.955)]
      group-hover:[transition-delay:80ms,80ms]
      group-focus-visible:[transition-delay:80ms,80ms]
    "
          />

          <span
            className="
      absolute left-0 top-0 flex h-14 w-[112px]
      transition-transform duration-400
      group-hover:-translate-x-14 group-focus-visible:-translate-x-14
    "
          >
            <span className="flex h-14 w-14 items-center justify-center text-white">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <span className="flex h-14 w-14 items-center justify-center text-white">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </span>
        </button>

        {/* BG */}
        <div
          className="h-[70vh] min-h-[540px] w-full bg-cover bg-center"
          style={{ backgroundImage: 'url(/modal-christmas/christmas.avif)' }}
        >
          <div className="h-full w-full bg-gradient-to-t from-black/65 via-black/45 to-black/30">
            <div className="flex h-full flex-col items-center justify-center gap-6 px-10 text-center">
              <h2 className="mt-38 text-xl md:text-6xl font-medium italic text-white drop-shadow leading-snug">
                Subscribe
                <br />
                and get -20% discount!
              </h2>

              {/* SUBSCRIBE */}
              <button
                onClick={handleSubscribe}
                className="
    mt-10 group relative inline-flex items-center justify-center
    overflow-hidden
    rounded-lg
    bg-primary text-white
    px-6 py-4 md:px-15 md:py-6 text-lg md:text-2xl font-semibold
    transition-colors duration-300 ease-out
    hover:text-primary
  "
              >
                <span
                  className="
      absolute inset-0
      w-0
      rounded-lg
      bg-white
      transition-[width] duration-300 ease-out
      group-hover:w-full
    "
                />

                <span className="relative z-10">Subscribe now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
