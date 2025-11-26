"use client"

import { clearCart } from "@/lib/features/cart/cartSlice"
import Link from "next/link"
import { useEffect } from "react"
import { useDispatch } from "react-redux"

export default function ClearCart() {

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(clearCart())
  })

  return <Link href="/">Back to home page</Link>
}