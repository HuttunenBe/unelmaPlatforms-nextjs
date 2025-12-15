'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';

type Box = { left: number; top: number; width: number; height: number };

// Desktop assets
const DESKTOP_LINE_SVGS = [
  '/path/line1.svg',
  '/path/line2.svg',
  '/path/line3.svg',
  '/path/line4.svg',
];

// Real SVG sizes (from your files)
const DESKTOP_LINE_WH = [
  { w: 265, h: 133 },
  { w: 282, h: 127 },
  { w: 286, h: 113 },
  { w: 246, h: 160 },
];

// Mobile: reuse one connector line
const MOBILE_LINE = '/path/line2.svg';
const MOBILE_LINE_WH = { w: 282, h: 127 }; // line2.svg

export default function WorkflowSection() {
  const t = useTranslations('Workflow');

  const steps = useMemo(
    () => [
      { key: 'sign', icon: '/path/sign.svg', label: t('signIn') },
      { key: 'sel', icon: '/path/sel.svg', label: t('selectProduct') },
      { key: 'sub', icon: '/path/sub.svg', label: t('submitOrder') },
      { key: 'cont', icon: '/path/cont.svg', label: t('provideContents') },
      { key: 'del', icon: '/path/del.svg', label: t('paymentDelivery') },
    ],
    [t],
  );

  return (
    <section className="w-full bg-black text-white">
      <div className="w-full bg-[url('/path/bg-path.png')] bg-cover bg-center py-12 md:py-28">
        <h2 className="text-xl md:text-4xl font-semibold mb-6 md:mb-12 text-center">
          {t('title')}
        </h2>

        {/* MOBILE */}
        <div className="md:hidden px-4">
          <MobileWorkflow steps={steps} />
        </div>

        {/* DESKTOP */}
        <div className="hidden md:block w-full px-3 sm:px-6 md:px-10">
          <DesktopWorkflow steps={steps} />
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- DESKTOP ----------------------------- */

function DesktopWorkflow({
  steps,
}: {
  steps: { key: string; icon: string; label: string }[];
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [boxes, setBoxes] = useState<Box[]>([]);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const compute = () => {
      const crect = el.getBoundingClientRect();
      const rects = iconRefs.current
        .slice(0, steps.length)
        .map(n => n?.getBoundingClientRect())
        .filter(Boolean) as DOMRect[];

      if (rects.length < 2) return;

      const centers = rects.map(r => ({
        x: (r.left + r.right) / 2 - crect.left,
        y: (r.top + r.bottom) / 2 - crect.top,
      }));

      const baseH = el.clientHeight * 0.52;

      const next: Box[] = [];
      for (let i = 0; i < centers.length - 1; i++) {
        const a = centers[i];
        const b = centers[i + 1];

        const left = Math.min(a.x, b.x);
        const width = Math.abs(b.x - a.x);

        const aspect = DESKTOP_LINE_WH[i].h / DESKTOP_LINE_WH[i].w;
        const refAspect = 0.48;
        const height = baseH * (aspect / refAspect);

        const midY = (a.y + b.y) / 2;
        const top = midY - height / 2;

        next.push({ left, top, width, height });
      }

      setBoxes(next);
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    window.addEventListener('resize', compute);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, [steps.length]);

  return (
    <div ref={containerRef} className="relative w-full mx-auto h-[220px]">
      <div className="absolute inset-0 pointer-events-none">
        {boxes.length === 4 &&
          boxes.map((b, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: b.left,
                top: b.top,
                width: b.width,
                height: b.height,
              }}
            >
              <Image
                src={DESKTOP_LINE_SVGS[i]}
                alt=""
                fill
                className="object-contain"
                priority
              />
            </div>
          ))}
      </div>

      <div className="absolute inset-0 flex items-end justify-between">
        {steps.map((s, i) => (
          <DesktopStep
            key={s.key}
            icon={s.icon}
            label={s.label}
            offset={i === 1 || i === 3 ? 'up' : undefined}
            setIconRef={node => {
              iconRefs.current[i] = node;
            }}
          />
        ))}
      </div>
    </div>
  );
}

function DesktopStep({
  icon,
  label,
  offset,
  setIconRef,
}: {
  icon: string;
  label: string;
  offset?: 'up';
  setIconRef: (node: HTMLDivElement | null) => void;
}) {
  const iconWrapRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    setIconRef(iconWrapRef.current);
  });

  return (
    <div
      className={[
        'flex flex-col items-center text-center',
        'w-[110px] lg:w-[140px]',
        offset ? '-translate-y-16' : '',
      ].join(' ')}
    >
      <div ref={iconWrapRef} className="leading-none">
        <Image
          src={icon}
          alt={label}
          width={120}
          height={120}
          className="w-20 h-20"
        />
      </div>
      <span className="mt-2 text-base leading-tight">{label}</span>
    </div>
  );
}

/* ----------------------------- MOBILE (measured zig-zag) ----------------------------- */

function MobileWorkflow({
  steps,
}: {
  steps: { key: string; icon: string; label: string }[];
}) {
  const left = [steps[0], steps[2], steps[4]];
  const right = [steps[1], steps[3]];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [boxes, setBoxes] = useState<Box[]>([]);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const compute = () => {
      const crect = el.getBoundingClientRect();

      const rects = iconRefs.current
        .slice(0, steps.length)
        .map(n => n?.getBoundingClientRect())
        .filter(Boolean) as DOMRect[];

      if (rects.length < 2) return;

      const centers = rects.map(r => ({
        x: (r.left + r.right) / 2 - crect.left,
        y: (r.top + r.bottom) / 2 - crect.top,
      }));

      const w = el.clientWidth;
      const mobileFactor = w < 380 ? 0.26 : 0.3;
      const baseH = el.clientHeight * mobileFactor;

      const LINE_GAP = 8;

      const next: Box[] = [];
      for (let i = 0; i < centers.length - 1; i++) {
        const a = centers[i];
        const b = centers[i + 1];

        const leftPx = Math.min(a.x, b.x);
        const widthPx = Math.abs(b.x - a.x);

        const aspect = MOBILE_LINE_WH.h / MOBILE_LINE_WH.w; // h/w
        const heightPx = Math.max(24, baseH * (aspect / 0.6));

        const midY = (a.y + b.y) / 2;
        const topPx = midY - heightPx / 2 + (i - 1.5) * LINE_GAP;

        next.push({
          left: leftPx,
          top: topPx,
          width: widthPx,
          height: heightPx,
        });
      }

      setBoxes(next);
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    window.addEventListener('resize', compute);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, [steps.length]);

  return (
    <div ref={containerRef} className="relative w-full max-w-[520px] mx-auto">
      <div className="grid grid-cols-2 gap-x-12 gap-y-20 items-start">
        <div className="flex flex-col gap-y-20">
          <MobileStep
            stepIndex={0}
            setIconRef={n => (iconRefs.current[0] = n)}
            icon={left[0].icon}
            label={left[0].label}
            align="left"
          />
          <MobileStep
            stepIndex={2}
            setIconRef={n => (iconRefs.current[2] = n)}
            icon={left[1].icon}
            label={left[1].label}
            align="left"
          />
          <MobileStep
            stepIndex={4}
            setIconRef={n => (iconRefs.current[4] = n)}
            icon={left[2].icon}
            label={left[2].label}
            align="left"
          />
        </div>

        <div className="flex flex-col gap-y-20 pt-14">
          <MobileStep
            stepIndex={1}
            setIconRef={n => (iconRefs.current[1] = n)}
            icon={right[0].icon}
            label={right[0].label}
            align="right"
          />
          <MobileStep
            stepIndex={3}
            setIconRef={n => (iconRefs.current[3] = n)}
            icon={right[1].icon}
            label={right[1].label}
            align="right"
          />
        </div>
      </div>

      {/* CONNECTORS (0->1, 1->2, 2->3, 3->4) */}
      <div className="absolute inset-0 pointer-events-none">
        {boxes.length === 4 &&
          boxes.map((b, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: b.left,
                top: b.top,
                width: b.width,
                height: b.height,
                transform: 'scaleX(1.15) scaleY(0.75)',
                transformOrigin: 'center',
              }}
            >
              <Image
                src={MOBILE_LINE}
                alt=""
                fill
                className={[
                  'object-contain',
                  i % 2 === 1 ? 'rotate-320' : '',
                ].join(' ')}
                priority
              />
            </div>
          ))}
      </div>
    </div>
  );
}

function MobileStep({
  stepIndex,
  icon,
  label,
  align,
  setIconRef,
}: {
  stepIndex: number;
  icon: string;
  label: string;
  align: 'left' | 'right';
  setIconRef: (node: HTMLDivElement | null) => void;
}) {
  const iconWrapRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    setIconRef(iconWrapRef.current);
  });

  return (
    <div
      className={[
        'w-[130px]',
        'flex flex-col items-center text-center',
        align === 'left' ? 'mr-auto' : 'ml-auto',
      ].join(' ')}
    >
      {/* ✅ MB pushes icon down => lines move down automatically.
          ✅ Except first (stepIndex 0).
      */}
      <div
        ref={iconWrapRef}
        className={['leading-none', stepIndex === 0 ? '' : 'mb-3 sm:mb-4'].join(
          ' ',
        )}
      >
        <Image
          src={icon}
          alt={label}
          width={120}
          height={120}
          className="w-7 h-7"
        />
      </div>

      <span className="mt-2 text-[10px] leading-tight">{label}</span>
    </div>
  );
}
