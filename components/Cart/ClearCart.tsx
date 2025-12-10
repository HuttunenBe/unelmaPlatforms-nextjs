"use client";

import {clearCart} from "@/lib/features/cart/cartSlice";
import Link from "next/link";
import {useEffect} from "react";
import {useDispatch} from "react-redux";
import {useTranslations, useLocale} from "next-intl";

export default function ClearCart() {
  const dispatch = useDispatch();
  const t = useTranslations("Cart");
  const locale = useLocale();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <Link
      href={`/${locale}`}
      className="
        inline-block px-8 py-4 rounded-xl
        text-white font-semibold
        bg-primary hover:bg-primary-shade-20
        transition-transform duration-200
        hover:scale-[1.03]
      "
    >
      {t("backToHome")} →
    </Link>
  );
}
