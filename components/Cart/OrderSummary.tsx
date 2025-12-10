"use client";

import Stripe from "stripe";
import {useTranslations} from "next-intl";

export default function OrderSummary({
  session,
}: {
  session: Stripe.Checkout.Session;
}) {
  const t = useTranslations("Cart");

  return (
    <div
      className="
        bg-white/70 backdrop-blur-sm
        border border-white-shade-30
        shadow-sm rounded-2xl
        p-6 sm:p-8 
        text-left mx-auto
        max-w-md sm:max-w-lg w-full
      "
    >
      <h2 className="text-2xl font-semibold text-primary-shade-70 mb-6">
        {t("orderSummaryTitle")}
      </h2>

      <div className="space-y-2 text-primary-shade-70">
        <p className="break-all">
          <span className="font-semibold">{t("orderIdLabel")}</span>{" "}
          {session.id}
        </p>

        <p>
          <span className="font-semibold">{t("totalAmountLabel")}</span>{" "}
          €{(session.amount_total! / 100).toFixed(2)}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold text-primary-shade-70 mb-3">
          {t("lineItemsTitle")}
        </h3>

        <div className="space-y-4">
          {session.line_items?.data.map((item) => (
            <div
              key={item.id}
              className="
                p-4 rounded-xl border border-white-shade-20 bg-white/50
                text-primary-shade-70 
              "
            >
              <p className="font-medium">{item.description}</p>
              <p className="text-primary-shade-20 text-sm sm:text-base">
                {t("lineItemQuantityLabel")} {item.quantity}
              </p>
              <p className="text-primary-shade-20 text-sm sm:text-base">
                {t("lineItemPriceLabel")} €{(item.amount_total / 100).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
