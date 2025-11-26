import Stripe from "stripe";
import { NextRequest } from 'next/server'
import { CartItem } from "@/lib/features/cart/cartSlice";
import { STRIPE_API_VERSION } from "@/lib/constants";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing STRIPE_SECRET_KEY");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: STRIPE_API_VERSION,
});

export async function POST(request: NextRequest) {
  try {
    // getting items and email from request body
    const body = await request.json()

    const {email, cartItems} = body

    // mapping items from cart to what stripe expects
    const lineItems = cartItems.map((item: CartItem) => {
      const basePrice = item.price; // eur
      const finalPrice = basePrice * 1.24;
      const unitAmount = Math.round(finalPrice * 100);

      return {
        price_data: {
          currency: "eur",
          product_data: {
            name: item.title,
          },
          unit_amount: unitAmount,
        },
        quantity: item.quantity,
      };
    });

    // creating stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card", "paypal", "mobilepay"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${request.nextUrl.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/cancel-payment`,
      customer_email: email,
    })
    if (!session.url) {
      return
    }
    return Response.json({ url: session.url })

  } catch (error) {
   console.error("error is: ", error)
   return Response.error()
  }
}