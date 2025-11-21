"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession, signIn } from "next-auth/react";

import CheckoutUserDetails from "@/components/Checkout/CheckoutUserDetails";
import CheckoutPaymentSection from "@/components/Checkout/CheckoutPaymentSection";
import CheckoutSummary from "@/components/Checkout/CheckoutSummary";
import CheckoutStepper from "@/components/Checkout/CheckoutStepper";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (status === "unauthenticated") {
      signIn(undefined, { callbackUrl: "/checkout" });
    }
  }, [status]);

  const goToStep = useCallback((s: number) => {
    setStep(s);
  }, []);

  if (status === "loading") {
    return <p className="pt-[140px] text-center">Loading...</p>;
  }

  if (!session) return null;

  
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 pt-[140px]">
      <CheckoutStepper step={step} onStepChange={goToStep} />

      {step === 1 && (
        <CheckoutUserDetails session={session} onNext={() => goToStep(2)} />
      )}

      {step === 2 && (
        <CheckoutPaymentSection onNext={() => goToStep(3)} />
      )}

      {step === 3 && <CheckoutSummary />}
    </div>
  );
}
