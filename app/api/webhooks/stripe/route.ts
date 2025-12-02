import { STRIPE_API_VERSION } from "@/lib/constants";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: STRIPE_API_VERSION,
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: Request) {
  const body = await req.text();
  const sig = (await headers()).get("stripe-signature");

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, sig!, endpointSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return new NextResponse(
      `Webhook Error: ${err instanceof Error ? err.message : String(err)}`,
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    try {
      const session = event.data.object as Stripe.Checkout.Session;

      const lineItems = await stripe.checkout.sessions.listLineItems(session.id);

      const userId = session.metadata?.userId;
      const productDocumentIds = session.metadata?.productIds;

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/orders`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              stripeId: session.id,
              amountTotal: session.amount_total ? session.amount_total / 100 : 0,
              currency: session.currency,
              orderStatus: session.payment_status,
              customerEmail: session.customer_details?.email,
              items: lineItems.data,

              ...(userId && {
                users_permissions_user: {
                  connect: [{ id: Number(userId) }],
                },
              }),

              ...(productDocumentIds && {
                products: {
                  connect: productDocumentIds
                    .split(",")
                    .map((documentId) => ({ documentId })),
                },
              }),
            },
          }),
        }
      );

      if (!response.ok) {
        console.error("Failed to save order to Strapi:", await response.text());
      } else {
        console.log("Order saved to Strapi");
      }
    } catch (error) {
      console.error("Webhook processing failed:", error);
    }
  }

  return NextResponse.json({ received: true });
}
