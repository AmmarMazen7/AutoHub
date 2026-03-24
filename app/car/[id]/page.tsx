'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCart } from '@/lib/cart-context'
import { carsDatabase as cars } from '@/lib/cars-data'
import Link from 'next/link'

export default function CarDetailPage() {
  const params = useParams()
  const car = cars.find(c => c.id === params.id)
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!car) {
    return (
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Car Not Found</h1>
          <Link href="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(car, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/shop" className="text-accent hover:text-secondary mb-8 inline-block">
          ← Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="bg-muted rounded-lg overflow-hidden">
            <div className="relative w-full aspect-square">
              <Image
                src={car.image}
                alt={`${car.year} ${car.make} ${car.model}`}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <p className="text-secondary text-sm font-semibold">{car.make}</p>
                <h1 className="text-4xl font-bold text-foreground mt-2">
                  {car.year} {car.make} {car.model}
                </h1>
              </div>

              <div className="mb-8">
                <p className="text-4xl font-bold text-accent">
                  ${car.price.toLocaleString()}
                </p>
              </div>

              <Card className="p-6 bg-card border border-border mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">Specifications</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground text-sm">Year</p>
                    <p className="text-foreground font-medium">{car.year}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Mileage</p>
                    <p className="text-foreground font-medium">{car.mileage.toLocaleString()} miles</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Transmission</p>
                    <p className="text-foreground font-medium">{car.transmission}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Fuel Type</p>
                    <p className="text-foreground font-medium">{car.fuelType}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Color</p>
                    <p className="text-foreground font-medium">{car.color}</p>
                  </div>

                </div>
              </Card>

              <Card className="p-6 bg-card border border-border mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">Description</h3>
                <p className="text-foreground leading-relaxed">{car.description}</p>
              </Card>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-foreground font-medium">Quantity:</label>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 text-foreground hover:bg-muted"
                    >
                      −
                    </button>
                    <span className="px-4 py-2 text-foreground">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 text-foreground hover:bg-muted"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="w-full bg-accent hover:bg-secondary text-accent-foreground"
                >
                  {added ? 'Added to Cart!' : 'Add to Cart'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
