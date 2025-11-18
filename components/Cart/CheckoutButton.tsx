"use client";

export default function CheckoutButton() {
  return (
    <button
      className="
        w-full 
        py-3.5 sm:py-4 
        rounded-xl 
        bg-(--primary) 
        hover:bg-(--primary-shade-20)
        text-white font-semibold 
        text-base sm:text-lg 
        tracking-wide
        transition-all duration-200 
        hover:scale-[1.015]
        shadow-[0_16px_40px_rgba(42,125,177,0.35)]
        active:scale-[0.985]
        focus:outline-none focus:ring-2 focus:ring-(--primary)/60
        relative
        overflow-hidden
      "
    >
      <span className="relative z-10 flex items-center justify-center gap-1.5">
        Proceed to Checkout
        <span className="text-xl leading-none">→</span>
      </span>
    </button>
  );
}
