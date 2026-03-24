'use client'

import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  })

  const subtotal = items.reduce((sum, item) => sum + item.car.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock success - in real app, you'd process with Stripe
    const orderId = Math.random().toString(36).substr(2, 9).toUpperCase()
    router.push(`/order-confirmation?orderId=${orderId}`)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
          <Link href="/shop">
            <Button className="bg-accent hover:bg-secondary text-accent-foreground">
              Back to Shop
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <Card className="p-6 bg-card border border-border">
                <h2 className="text-xl font-bold text-foreground mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground md:col-span-2"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground md:col-span-2"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground md:col-span-2"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <input
                    type="text"
                    name="zip"
                    placeholder="ZIP Code"
                    value={formData.zip}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </Card>

              {/* Payment Information */}
              <Card className="p-6 bg-card border border-border">
                <h2 className="text-xl font-bold text-foreground mb-4">Payment Information</h2>
                <p className="text-muted-foreground text-sm mb-4">
                  This is a demo. Use any test card details (e.g., 4111 1111 1111 1111)
                </p>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="cardName"
                    placeholder="Cardholder Name"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="4111 1111 1111 1111"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    required
                    maxLength={19}
                    className="w-full px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="cardExpiry"
                      placeholder="MM/YY"
                      value={formData.cardExpiry}
                      onChange={handleInputChange}
                      required
                      maxLength={5}
                      className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                    />
                    <input
                      type="text"
                      name="cardCVC"
                      placeholder="CVC"
                      value={formData.cardCVC}
                      onChange={handleInputChange}
                      required
                      maxLength={4}
                      className="px-4 py-2 border border-border rounded bg-input text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 bg-card border border-border sticky top-8">
                <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-border max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.car.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.car.year} {item.car.make} {item.car.model} x{item.quantity}
                      </span>
                      <span className="text-foreground font-medium">
                        ${(item.car.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (10%)</span>
                    <span className="text-foreground">${tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-accent">${total.toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-accent hover:bg-secondary text-accent-foreground"
                >
                  {loading ? 'Processing...' : 'Complete Purchase'}
                </Button>

                <Link href="/cart" className="w-full block mt-3">
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                    Back to Cart
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
