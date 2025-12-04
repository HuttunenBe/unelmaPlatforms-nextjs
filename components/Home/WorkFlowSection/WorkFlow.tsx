'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function WorkflowSection() {
  const t = useTranslations('Workflow');

  return (
    <section className="w-full bg-black text-white flex flex-col items-center overflow-x-hidden">
      <div className="w-full bg-[url('/path/bg-path.png')] bg-cover bg-center py-10 md:py-16">
        {/* Title */}
        <h2 className="text-xl md:text-3xl font-semibold mb-6 text-center">
          {t('title')}
        </h2>

        {/* Desktop / tablet timeline */}
        <div className="hidden md:flex items-center justify-center max-w-5xl mx-auto px-2">
          {/* Sign In */}
          <div className="flex flex-col items-center text-center translate-y-4">
            <Image
              src="/path/sign.svg"
              alt={t('signIn')}
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">{t('signIn')}</span>
          </div>

          {/* Line 1 */}
          <Image
            src="/path/line1.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto translate-y-[-30px]"
          />

          {/* Select product */}
          <div className="flex flex-col items-center text-center -translate-y-20">
            <Image
              src="/path/sel.svg"
              alt={t('selectProduct')}
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">{t('selectProduct')}</span>
          </div>

          {/* Line 2 */}
          <Image
            src="/path/line2.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto -translate-y-3"
          />

          {/* Submit */}
          <div className="flex flex-col items-center text-center translate-y-3">
            <Image
              src="/path/sub.svg"
              alt={t('submitOrder')}
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">{t('submitOrder')}</span>
          </div>

          {/* Line 3 */}
          <Image
            src="/path/line3.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto translate-y-[-50px]"
          />

          {/* Provide contents */}
          <div className="flex flex-col items-center text-center -translate-y-20">
            <Image
              src="/path/cont.svg"
              alt={t('provideContents')}
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">{t('provideContents')}</span>
          </div>

          {/* Line 4 */}
          <Image
            src="/path/line4.svg"
            alt=""
            width={120}
            height={40}
            className="w-24 lg:w-28 h-auto translate-y-[-20px]"
          />

          {/* Delivery */}
          <div className="flex flex-col items-center text-center translate-y-4">
            <Image
              src="/path/del.svg"
              alt={t('paymentDelivery')}
              width={56}
              height={56}
              className="w-10 h-10"
            />
            <span className="mt-2 text-sm">{t('paymentDelivery')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
