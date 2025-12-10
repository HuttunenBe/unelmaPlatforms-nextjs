"use client";

import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/store";
import {
  changeQuantity,
  removeFromCart,
  clearCart,
} from "@/lib/features/cart/cartSlice";

import CartSummary from "@/components/Cart/CartSummary";
import CartItemsSection from "@/components/Cart/CartItemsSection";
import MobileCheckoutBar from "@/components/Cart/MobileCheckoutBar";
import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/20/solid";
import { useTranslations, useLocale } from "next-intl";

export default function CartPage() {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();
  const t = useTranslations("Cart");
  const locale = useLocale();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const taxRate = 0.24;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center pt-40">
        <div className="inline-flex flex-col items-center gap-4">
          <ShoppingBagIcon className="text-primary-shade-20 w-20 h-20" />

          <h1 className="text-4xl font-bold text-primary-shade-70">
            {t("emptyTitle")}
          </h1>

          <p className="text-primary-shade-20 mb-6 text-lg max-w-md">
            {t("emptyDescription")}
          </p>

          <Link
            href={`/${locale}/products`}
            className="
              inline-block px-8 py-4 rounded-xl text-white font-semibold
              bg-primary hover:bg-primary-shade-20
              transition-transform duration-200 hover:scale-[1.03]
            "
          >
            {t("browseProducts")} →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pb-[120px] pt-20 grid grid-cols-1 md:grid-cols-3 gap-14">
        <div className="md:col-span-2">
          <CartItemsSection
            items={items}
            subtotal={subtotal}
            onIncrease={(id) =>
              dispatch(
                changeQuantity({
                  id,
                  quantity: items.find(i => i.id === id)!.quantity + 1,
                })
              )
            }
            onDecrease={(id) =>
              dispatch(
                changeQuantity({
                  id,
                  quantity: items.find(i => i.id === id)!.quantity - 1,
                })
              )
            }
            onRemove={(id) => dispatch(removeFromCart(id))}
            onClear={() => dispatch(clearCart())}
          />
        </div>

        <CartSummary
          subtotal={subtotal}
          tax={tax}
          total={total}
        />
      </div>

      <MobileCheckoutBar total={subtotal} />
    </>
  );
}
