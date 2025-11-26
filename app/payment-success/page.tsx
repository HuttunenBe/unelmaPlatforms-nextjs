"use server"

import ClearCart from "@/components/Cart/ClearCart"
import OrderSummary from "@/components/Cart/OrderSummary"
import { getStripeSession } from "@/lib/actions/stripe.actions"


export default async function PaymentSuccess({
  searchParams,
}: {
  searchParams: Promise<{ session_id: string }>
}) {

  const sessionId = (await searchParams).session_id

  const session = await getStripeSession(sessionId)

  if (!session) {
    return <p>Error loading session details.</p>
  }
  
  return (
    <> 
      <h1>Payment successful! 🩷</h1>
     <OrderSummary session={session}/>
     <ClearCart/>
    </>
  )
}