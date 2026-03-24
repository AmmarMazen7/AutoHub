'use client'

import { useState, useMemo } from 'react'
import { FilterBar } from '@/components/filter-bar'
import { CarCard } from '@/components/car-card'
import { useCart } from '@/lib/cart-context'
import { carsDatabase } from '@/lib/cars-data'

export default function ShopPage() {
  const { addToCart } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name-asc')

  const filteredAndSortedCars = useMemo(() => {
    let filtered = carsDatabase.filter((car) => {
      const query = searchQuery.toLowerCase()
      return (
        car.make.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.year.toString().includes(query)
      )
    })

    // Sort
    switch (sortBy) {
      case 'name-desc':
        return filtered.sort((a, b) =>
          `${b.make} ${b.model}`.localeCompare(`${a.make} ${a.model}`)
        )
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price)
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price)
      case 'year-desc':
        return filtered.sort((a, b) => b.year - a.year)
      case 'name-asc':
      default:
        return filtered.sort((a, b) =>
          `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`)
        )
    }
  }, [searchQuery, sortBy])

  const handleReset = () => {
    setSearchQuery('')
    setSortBy('name-asc')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Shop Our Collection</h1>
          <p className="text-muted-foreground text-lg">
            Browse {filteredAndSortedCars.length} vehicles
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onReset={handleReset}
        />

        {/* Cars Grid */}
        {filteredAndSortedCars.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onAddToCart={() => addToCart(car)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 text-center">
            <div className="bg-muted/50 rounded-lg py-12">
              <h3 className="text-2xl font-semibold mb-2">No vehicles found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={handleReset}
                className="text-accent hover:text-accent/80 font-semibold"
              >
                Clear filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
