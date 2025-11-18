"use client";

import { FaCcVisa, FaCcMastercard } from "react-icons/fa";
import { BsPaypal } from "react-icons/bs";

export default function PaymentIcons() {
  return (
    <div
      className="
        flex flex-wrap items-center gap-2 sm:gap-3 
        mt-2 select-none opacity-95
      "
    >
      {[
        <FaCcVisa key="visa" />,
        <FaCcMastercard key="mc" />,
        <BsPaypal key="paypal" />,
      ].map((Icon, i) => (
        <div
          key={i}
          className="
            flex items-center justify-center
            bg-white/90 
            rounded-lg sm:rounded-xl 
            px-2.5 sm:px-3
            py-1.5 sm:py-2
            border border-[rgba(13,37,53,0.08)]
            shadow-[0_2px_6px_rgba(0,0,0,0.06)]
            hover:shadow-[0_4px_12px_rgba(0,0,0,0.10)]
            transition-all duration-200
          "
        >
          <Icon.type className="text-[22px] sm:text-[26px] text-(--primary-shade-70)" />
        </div>
      ))}
    </div>
  );
}
