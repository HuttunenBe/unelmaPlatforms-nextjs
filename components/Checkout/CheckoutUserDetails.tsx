"use client";

import { Session } from "next-auth";

interface CheckoutUserDetailsProps {
  session: Session;
  onNext: () => void;
}

export default function CheckoutUserDetails({ session, onNext }: CheckoutUserDetailsProps) {
  return (
    <section className="bg-white shadow-md rounded-2xl p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-primary-shade-70 mb-6">
        Your Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        <div className="flex flex-col">
          <label className="text-sm text-primary-shade-20 mb-1">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            className="bg-white-shade-20/20 rounded-lg px-3 py-2"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-primary-shade-20 mb-1">Email</label>
          <input
            type="email"
            value={session?.user?.email ?? ""}
            readOnly
            className="bg-white-shade-20/20 rounded-lg px-3 py-2 opacity-70"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-primary-shade-20 mb-1">Phone</label>
          <input
            type="tel"
            placeholder="+358…"
            className="bg-white-shade-20/20 rounded-lg px-3 py-2"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-primary-shade-20 mb-1">Address</label>
          <input
            type="text"
            placeholder="Street 123"
            className="bg-white-shade-20/20 rounded-lg px-3 py-2"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-primary-shade-20 mb-1">City</label>
          <input
            type="text"
            placeholder="Helsinki"
            className="bg-white-shade-20/20 rounded-lg px-3 py-2"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-primary-shade-20 mb-1">Postal Code</label>
          <input
            type="text"
            placeholder="00100"
            className="bg-white-shade-20/20 rounded-lg px-3 py-2"
          />
        </div>

      </div>

      <button
        onClick={onNext}
        className="
          mt-8 w-full py-3 rounded-xl bg-primary text-white 
          font-semibold hover:bg-primary-shade-20 
          transition-all hover:scale-[1.015]
          cursor-pointer
        "
      >
        Continue →
      </button>
    </section>
  );
}
