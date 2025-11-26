import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { STRIPE_API_VERSION } from "@/lib/constants";
import { Stripe } from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing STRIPE_SECRET_KEY");
}

if (!process.env.STRIPE_WEBHOOK_SECRET) {
  throw new Error("Missing STRIPE_WEBHOOK_SECRET");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: STRIPE_API_VERSION,
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;


export async function POST(request: Request) {
  const body = await request.text()
  const signature = (await headers()).get('stripe-signature')

  if (!signature) {
    throw new Error("Missing or invalid signature.")
  }
  
  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, endpointSecret);
  } catch (error) {
    console.error(error)
  }

  if (!event) {
    throw new Error("Error constructing Stripe event.")
  }
  switch (event.type) {
    case "checkout.session.completed":
      console.log("We are sending email with some info!")
      break;
    default:
      console.log(`Unhandled event type: ${event.type}`);
    
  }
  return new NextResponse(JSON.stringify({ received: true }), {
    status: 200,
  })
}