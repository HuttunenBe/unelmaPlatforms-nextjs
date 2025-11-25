"use client"

import { clearCart } from "@/lib/features/cart/cartSlice"
import { useEffect } from "react"
import { useDispatch } from "react-redux"

export default function PaymentSuccess() {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(clearCart())
  }, [])
  return (
    // should i clear the cart here...? 
    <h1>Payment successful! 🩷</h1>
  )
}