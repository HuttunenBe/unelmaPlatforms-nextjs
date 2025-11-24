"use client";

import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";

export default function CheckoutButton() {
  const router = useRouter();
  const { data: session } = useSession();

  const handleCheckout = async () => {

     if (!session) {
      signIn(undefined, { callbackUrl: "/cart" });
      return;
    }

    try {
      const response = await fetch("/api/checkout-sessions", {
        method: "POST",
      })
      const data = await response.json()

      router.push(data.url)
    } catch (error) {
      console.error(error)
      alert("something went wrong :(")
    }
    
  }

  return (
    <button
      onClick={handleCheckout}
      className="
        w-full 
        py-4 
        rounded-xl 
        bg-primary hover:bg-primary-shade-20
        text-white font-semibold 
        text-lg
        transition-all 
        hover:scale-[1.015] active:scale-[0.985]
        cursor-pointer
      "
    >
      Proceed to Checkout →
    </button>
  );
}

