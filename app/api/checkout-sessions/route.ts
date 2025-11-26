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
      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: item.title
          },
          unit_amount: Number((item.price * 0.24).toFixed(2)) * 100 + Number((item.price).toFixed(2)) * 100
        },
        quantity: item.quantity
      }
    })

    // creating stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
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