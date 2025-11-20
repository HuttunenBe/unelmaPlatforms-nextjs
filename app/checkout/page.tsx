"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";

import CheckoutUserDetails from "@/components/Checkout/CheckoutUserDetails";
import CheckoutPaymentSection from "@/components/Checkout/CheckoutPaymentSection";
import CheckoutSummary from "@/components/Checkout/CheckoutSummary";
import CheckoutStepper from "@/components/Checkout/CheckoutStepper";

type Step = 1 | 2 | 3;

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const [step, setStep] = useState<Step>(1);

  if (status === "loading") return <p>Loading...</p>;

  if (!session) {
    signIn(undefined, { callbackUrl: "/checkout" });
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 pt-[140px]">
      <CheckoutStepper step={step} onStepChange={(s) => setStep(s as Step)} />

      {step === 1 && (
        <CheckoutUserDetails
          session={session}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <CheckoutPaymentSection
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && <CheckoutSummary />}
    </div>
  );
}
