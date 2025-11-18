"use client";

import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/store";
import { changeQuantity, removeFromCart, clearCart } from "@/lib/features/cart/cartSlice";
import Link from "next/link";

export default function CartPage() {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center pt-[140px] md:pt-40">
        <h1 className="text-3xl font-bold text-[#0E2839] mb-4">Your Cart is Empty</h1>
        <p className="text-[#8E8B8B] mb-8">Looks like you haven’t added anything yet.</p>

        <Link
          href="/products"
          className="px-6 py-3 rounded-lg bg-[#0E2839] text-white font-medium hover:bg-[#0b1f2c] transition"
        >
          Browse Products →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
      
      <div className="md:col-span-2 space-y-6">

        <h1 className="text-3xl font-bold text-[#0E2839] mb-4">Shopping Cart</h1>

        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 border rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="relative w-28 h-28 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={item.image ?? "/product_placeholder.jpg"}
                alt={item.title}
                fill
                className="object-contain p-3"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-semibold text-[#0E2839]">
                {item.title}
              </h2>

              <p className="text-sm text-[#8E8B8B] mb-3">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <div className="flex items-center gap-2">
                <span className="text-sm text-[#0E2839]">Qty:</span>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    dispatch(
                      changeQuantity({
                        id: item.id,
                        quantity: Number(e.target.value),
                      })
                    )
                  }
                  className="w-16 border rounded-lg px-2 py-1 text-sm bg-gray-50 focus:ring-[#2a7db1] focus:border-[#2a7db1] outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={() => dispatch(clearCart())}
          className="text-sm text-[#8E8B8B] hover:text-red-600 mt-2"
        >
          Clear entire cart
        </button>

      </div>

      <div className="bg-white border rounded-2xl shadow-md p-6 h-fit sticky top-20">
        <h2 className="text-xl font-bold text-[#0E2839] mb-4">Order Summary</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-[#8E8B8B]">Subtotal</span>
            <span className="font-medium text-[#0E2839]">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-[#8E8B8B]">Shipping</span>
            <span className="text-[#8E8B8B]">Calculated at checkout</span>
          </div>

          <div className="border-t my-3"></div>

          <div className="flex justify-between text-lg font-semibold text-[#0E2839]">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>

        <button
          className="
            w-full mt-6 py-3 rounded-lg 
            bg-[#2a7db1] hover:bg-[#22648e] 
            text-white font-medium text-lg 
            transition
          "
        >
          Proceed to Checkout →
        </button>
      </div>

    </div>
  );
}
