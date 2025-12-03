import Stripe from "stripe";
import { NextRequest } from "next/server";
import { CartItem } from "@/lib/features/cart/cartSlice";
import { STRIPE_API_VERSION } from "@/lib/constants";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing STRIPE_SECRET_KEY");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: STRIPE_API_VERSION,
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return new Response(
        JSON.stringify({ error: "You must be logged in to checkout." }),
        { status: 401 }
      );
    }

    const { cartItems }: { cartItems: CartItem[] } = await request.json();

    console.log("CART ITEMS ARE", cartItems)

    const lineItems = cartItems.map((item) => {
      const basePrice = item.price;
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

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card", "paypal", "mobilepay"],
      line_items: lineItems,
      mode: "payment",

      success_url: `${request.nextUrl.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/cancel-payment`,

      customer_email: session.user.email,

      metadata: {
        userId: String(session.user.id),
        productIds: cartItems.map((i) => i.id).join(","),
      },
    });

    return Response.json({ url: stripeSession.url });

  } catch (error) {
    console.error("Checkout error:", error);
    return Response.error();
  }
}
