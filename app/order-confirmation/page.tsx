'use client'

import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import { useEffect } from 'react'

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId') || 'UNKNOWN'
  const { items, clearCart } = useCart()

  useEffect(() => {
    // Clear the cart after order is placed
    if (items.length > 0) {
      clearCart()
    }
  }, [])

  const subtotal = items.reduce((sum, item) => sum + item.car.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Order Confirmed!
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Thank you for your purchase
          </p>
          <p className="text-lg font-semibold text-accent">
            Order ID: {orderId}
          </p>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Items */}
          <Card className="p-6 bg-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4">Order Items</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.car.id} className="flex justify-between pb-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-foreground">
                      {item.car.year} {item.car.make} {item.car.model}
                    </p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-accent">
                    ${(item.car.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Summary */}
          <Card className="p-6 bg-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (10%)</span>
                <span className="text-foreground">${tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-accent">${total.toLocaleString()}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Next Steps */}
        <Card className="p-6 bg-card border border-border mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">What's Next?</h2>
          <ul className="space-y-3 text-foreground">
            <li className="flex gap-3">
              <span className="text-accent font-bold">1.</span>
              <span>You will receive a confirmation email with your order details</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">2.</span>
              <span>Our team will contact you within 24 hours to arrange delivery or pickup</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">3.</span>
              <span>Track your order status on our website using your Order ID</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">4.</span>
              <span>Enjoy your new vehicle!</span>
            </li>
          </ul>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/" className="flex-1">
            <Button className="w-full bg-accent hover:bg-secondary text-accent-foreground">
              Back to Home
            </Button>
          </Link>
          <Link href="/shop" className="flex-1">
            <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
