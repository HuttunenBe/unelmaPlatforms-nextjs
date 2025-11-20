"use client";

interface CheckoutPaymentSectionProps {
  onNext: () => void;
}

export default function CheckoutPaymentSection({ onNext }: CheckoutPaymentSectionProps) {
  return (
    <section className="bg-white shadow-md rounded-2xl p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-primary-shade-70 mb-6">
        Payment
      </h2>

      <p className="text-primary-shade-20 text-sm">
        Coming soon...
      </p>

      <button
        onClick={onNext}
        className="
          mt-8 w-full py-3 rounded-xl bg-primary text-white 
          font-semibold hover:bg-primary-shade-20 
          transition-all hover:scale-[1.015]
          cursor-pointer
        "
      >
        Review Order →
      </button>
    </section>
  );
}
