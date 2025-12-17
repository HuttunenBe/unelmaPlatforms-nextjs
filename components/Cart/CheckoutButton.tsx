"use client";

import {useRouter} from "next/navigation";
import {useSession, signIn} from "next-auth/react";
import {useSelector} from "react-redux";
import {RootState} from "@/lib/store";
import {useState} from "react";
import LoadingSpinner from "../Common/LoadingSpinner/LoadingSpinner";
import {showErrorMessage} from "../Common/SweetAlert/SweetAlert";
import {useTranslations, useLocale} from "next-intl";

export default function CheckoutButton() {
  const router = useRouter();
  const {data: session} = useSession();
  const items = useSelector((state: RootState) => state.cart.items);
  const [loading, setLoading] = useState(false);

  const t = useTranslations("Cart");
  const locale = useLocale();

  const handleCheckout = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/checkout-sessions", {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
          cartItems: items,
        }),
      });

      const data = await response.json();

      if (!session) {
        return signIn(undefined, {callbackUrl: `/${locale}/cart`});
      }

      router.push(data.url);
    } catch (error) {
      console.error(error);
      showErrorMessage(t("errorTitle"), t("checkoutError"));
    } finally {
      setLoading(false);
    }
  };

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
      {loading ? <LoadingSpinner size="small" /> : t("proceedToCheckout")}
    </button>
  );
}
