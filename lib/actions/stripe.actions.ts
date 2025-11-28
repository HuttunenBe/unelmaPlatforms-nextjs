"use server"

import Stripe from "stripe";
import { STRIPE_API_VERSION } from "../constants";


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: STRIPE_API_VERSION,
});

export const getStripeSession = async (sessionId: string) => {

  if (!stripe) {
    throw new Error("Failed to create Stripe instance...")
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['line_items.data.price.product'],
    })
    return session
  } catch (error) {
    console.log(error)
    return null
  }
}