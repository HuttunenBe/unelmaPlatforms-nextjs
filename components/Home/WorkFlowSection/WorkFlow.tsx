'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

type Step = { key: string; icon: string; label: string };

export default function WorkflowSection() {
  const t = useTranslations('Workflow');

  const steps: Step[] = useMemo(
    () => [
      { key: 'sign', icon: '/path/sign.svg', label: t('signIn') },
      { key: 'sel', icon: '/path/sel.svg', label: t('selectProduct') },
      { key: 'sub', icon: '/path/sub.svg', label: t('submitOrder') },
      { key: 'cont', icon: '/path/cont.svg', label: t('provideContents') },
      { key: 'del', icon: '/path/del.svg', label: t('paymentDelivery') },
    ],
    [t],
  );

  const delayClasses = ['wf-d0', 'wf-d1', 'wf-d2', 'wf-d3', 'wf-d4'];

  return (
    <section className="w-full bg-black text-white">
      <div className="w-full bg-[url('/path/bg-path.avif')] bg-cover bg-center py-10 md:py-20">
        <h2 className="text-xl md:text-4xl font-semibold text-center mb-12 md:mb-36">
          {t('title')}
        </h2>

        <div className="wf-cycle w-full px-4 md:px-16">
          <div className="grid grid-cols-5 gap-10 items-start justify-items-center">
            {steps.map((s, i) => (
              <div
                key={s.key}
                className={`wf-step ${delayClasses[i]} flex flex-col items-center text-center self-start`}
              >
                <Image
                  src={s.icon}
                  alt={s.label}
                  width={120}
                  height={120}
                  className="w-6 h-6 sm:w-10 sm:h-10 md:w-16 md:h-16 lg:w-20 lg:h-20"
                  priority={i === 0}
                />
                <span className="mt-2 text-[10px] md:text-lg leading-snug">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
