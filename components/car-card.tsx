'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, Zap } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { Car } from '@/lib/cars-data'

interface CarCardProps {
  car: Car
  onAddToCart?: () => void
}

export function CarCard({ car, onAddToCart }: CarCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(car.price)

  return (
    <div className="group bg-card rounded-lg overflow-hidden border border-border hover:border-accent transition-all duration-300 shadow-sm hover:shadow-md">
      {/* Image Container */}
      <div className="relative overflow-hidden h-64 bg-muted">
        <Link href={`/car/${car.id}`}>
          <Image
            src={car.image}
            alt={`${car.year} ${car.make} ${car.model}`}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </Link>

        {/* Badge */}
        <div className="absolute top-3 right-3 flex gap-2">
          {car.fuelType === 'Electric' && (
            <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3" />
              EV
            </div>
          )}
          {car.fuelType === 'Hybrid' && (
            <div className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Hybrid
            </div>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 left-3 bg-background/80 hover:bg-background rounded-full p-2 transition-all duration-200 backdrop-blur-sm"
        >
          <Heart
            className={`w-5 h-5 ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-foreground'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col h-full">
        {/* Title */}
        <div className="mb-2">
          <p className="text-xs text-muted-foreground uppercase font-semibold">{car.year}</p>
          <Link href={`/car/${car.id}`}>
            <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
              {car.make} {car.model}
            </h3>
          </Link>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 my-3 text-xs">
          <div className="text-muted-foreground">
            <p className="font-semibold text-foreground">{car.horsepower}</p>
            <p>Horsepower</p>
          </div>
          <div className="text-muted-foreground">
            <p className="font-semibold text-foreground">{car.transmission}</p>
            <p>Transmission</p>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4 pt-3 border-t border-border">
          <p className="text-2xl font-bold text-primary">{formattedPrice}</p>
        </div>

        {/* Button */}
        <div className="mt-auto">
          <Link href={`/car/${car.id}`} className="block mb-2">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          <Button
            onClick={onAddToCart}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}
