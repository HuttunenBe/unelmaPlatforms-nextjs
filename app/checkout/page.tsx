"use client";

import { useSession, signIn } from "next-auth/react";

export default function CheckoutPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (!session) {
    signIn(undefined, { callbackUrl: "/checkout" });
    return null;
  }

  return (
    <div className="pt-40 text-center">
      <h1 className="text-4xl font-bold text-primary-shade-70">
        Checkout Page
      </h1>

      <p className="text-primary-shade-20 mt-4">
        Coming soon! 🦭
      </p>
    </div>
  );
}
