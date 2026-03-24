'use client'

import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)

  const subtotal = items.reduce((sum, item) => sum + item.car.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax - discount

  const applyPromo = () => {
    if (promoCode === 'SAVE10') {
      setDiscount(subtotal * 0.1)
    } else if (promoCode === 'SAVE20') {
      setDiscount(subtotal * 0.2)
    } else {
      setDiscount(0)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Start shopping to add cars to your cart.</p>
          <Link href="/shop">
            <Button className="bg-accent hover:bg-secondary text-accent-foreground">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.car.id} className="p-6 bg-card border border-border">
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="relative w-32 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.car.image}
                      alt={`${item.car.year} ${item.car.make} ${item.car.model}`}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.car.year} {item.car.make} {item.car.model}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">{item.car.color}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.car.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-1 border border-border rounded hover:bg-muted text-foreground"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-foreground">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.car.id, item.quantity + 1)}
                          className="px-2 py-1 border border-border rounded hover:bg-muted text-foreground"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.car.id)}
                        className="text-destructive hover:text-destructive/80 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right flex flex-col justify-between">
                    <p className="text-2xl font-bold text-accent">
                      ${(item.car.price * item.quantity).toLocaleString()}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      ${item.car.price.toLocaleString()} each
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-card border border-border sticky top-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (10%)</span>
                  <span className="text-foreground">${tax.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between mb-6">
                <span className="text-lg font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-accent">${total.toLocaleString()}</span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-3 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <Button
                    onClick={applyPromo}
                    variant="outline"
                    className="border-border text-foreground hover:bg-muted"
                  >
                    Apply
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Try: SAVE10 or SAVE20</p>
              </div>

              <Link href="/checkout" className="w-full block">
                <Button className="w-full bg-accent hover:bg-secondary text-accent-foreground mb-3">
                  Proceed to Checkout
                </Button>
              </Link>

              <Link href="/shop" className="w-full block">
                <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                  Continue Shopping
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
