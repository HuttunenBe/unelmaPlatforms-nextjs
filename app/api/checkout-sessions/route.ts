import Stripe from "stripe";
import { NextRequest } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2025-11-17.clover",
});


export async function POST(request: NextRequest) {
  try {
    // create a stripe session
    // with hardcoded values for now
    // later need to get them from request body
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Unelma Cloud"
            },
            unit_amount: 1000, // Price in cents
          },
          quantity: 1,
        }
      ],
      mode: "payment",
      success_url: `${request.nextUrl.origin}/payment-success`,
      cancel_url: `${request.nextUrl.origin}/cancel-payment`
    })
    if (!session.url) {
      return
    }
    
    return Response.json({url: session.url})

  } catch (error) {
   console.error("error is: ", error)
   return Response.error()
  }
}