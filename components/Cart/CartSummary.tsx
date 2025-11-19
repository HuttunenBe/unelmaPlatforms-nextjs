"use client";

import PriceLine from "./PriceLine";
import CheckoutButton from "./CheckoutButton";
import CouponForm from "./CouponForm";
import PaymentIcons from "./PaymentIcons";

interface CartSummaryProps {
  subtotal: number;
  tax: number;
  total: number;
}

export default function CartSummary({ subtotal, tax, total }: CartSummaryProps) {
  return (
    <aside
      className="
        bg-white/75 backdrop-blur-xl
        rounded-3xl border border-[rgba(13,37,53,0.06)]
        shadow-[0_18px_60px_rgba(0,0,0,0.16)]
        p-6 sm:p-8 
        h-fit sticky top-24
        flex flex-col gap-8 sm:gap-10
      "
    >
      <h2
        className="
          text-xl sm:text-2xl 
          font-bold text-(--primary-shade-70)
        "
      >
        Order Summary
      </h2>

      <div className="opacity-95">
        <CouponForm />
      </div>

      <div className="space-y-4 sm:space-y-5 text-sm sm:text-base">
        <PriceLine label="Subtotal" value={`$${subtotal.toFixed(2)}`} />

        <PriceLine label="Tax (24%)" value={`$${tax.toFixed(2)}`} />

        <PriceLine label="Delivery" value="🤔🤔🤔" />

        <div className="border-t pt-4 border-[rgba(13,37,53,0.08)]">
          <div
            className="
              flex justify-between 
              text-lg sm:text-xl 
              font-semibold text-(--primary-shade-70)
            "
          >
            <span>Total (incl. VAT)</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <CheckoutButton />

      <div
        className="
          flex flex-col gap-3 
          text-[11px] sm:text-xs 
          text-(--primary-shade-20) opacity-90
        "
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-(--primary)" />
            Secure checkout guaranteed
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-(--primary)" />
            Instant digital delivery
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-2">
          <PaymentIcons />
        </div>
      </div>
    </aside>
  );
}

