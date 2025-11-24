"use client";

import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useState } from "react";
import LoadingSpinner from "../Common/LoadingSpinner/LoadingSpinner";
import { showErrorMessage } from "../Common/SweetAlert/SweetAlert";

export default function CheckoutButton() {
  const router = useRouter();
  const { data: session } = useSession();
  const items = useSelector((state: RootState) => state.cart.items);
  const [loading, setLoading] = useState(false)

  console.log(items)

  const handleCheckout = async () => {
     if (!session) {
      signIn(undefined, { callbackUrl: "/cart" });
      return;
    }
    try {
      setLoading(true)
      const response = await fetch("/api/checkout-sessions", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({
          cartItems: items,
          email: session.user?.email
        })
      })
      const data = await response.json()
      router.push(data.url)
    } catch (error) {
      console.error(error)
      showErrorMessage("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      disabled={loading}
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
        flex
        items-center
        justify-center
      "
    >
      {loading ? <LoadingSpinner size="small"/> : "Proceed to Checkout →"}
    </button>
  );
}

