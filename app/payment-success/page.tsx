'use server';

import { getTranslations } from 'next-intl/server';
import ClearCart from '@/components/Cart/ClearCart';
import OrderSummary from '@/components/Cart/OrderSummary';
import { getStripeSession } from '@/lib/actions/stripe.actions';

export default async function PaymentSuccess({
  searchParams,
}: {
  searchParams: Promise<{ session_id: string }>;
}) {
  const t = await getTranslations('Payments');

  const sessionId = (await searchParams).session_id;
  const session = await getStripeSession(sessionId);

  if (!session) {
    return (
      <p className="text-center text-primary-shade-70 mt-40">
        {t('sessionError')}
      </p>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-28 pt-40 text-center">
      <h1 className="text-4xl font-bold text-primary-shade-70 mb-4">
        {t('successTitle')}
      </h1>

      <p className="text-primary-shade-20 mb-10 text-lg">
        {t('successDescription')}
      </p>

      <OrderSummary session={session} />

      <div className="mt-10">
        <ClearCart />
      </div>
    </div>
  );
}
