import Link from 'next/link'
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CarCard } from '@/components/car-card'
import { carsDatabase } from '@/lib/cars-data'

export default function Home() {
  const featuredCars = carsDatabase.slice(0, 3)

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Drive Your Dream Car Today
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Explore our premium collection of luxury and quality vehicles. From electric innovation to classic performance, find your perfect car.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
                    Shop Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 rounded-lg blur-3xl"></div>
                <div className="relative bg-primary-foreground/10 backdrop-blur rounded-lg p-8 text-center">
                  <div className="text-6xl font-bold text-accent mb-2">500+</div>
                  <p className="text-lg">Premium Vehicles in Stock</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Why Choose AutoHub</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Smart Selection',
                description: 'Curated collection of the finest vehicles with advanced filtering options.',
              },
              {
                icon: Shield,
                title: 'Secure Transactions',
                description: 'Safe and secure checkout process with encrypted payment handling.',
              },
              {
                icon: Truck,
                title: 'Nationwide Delivery',
                description: 'Free shipping and delivery options available for all vehicles.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-8 border border-border hover:border-accent transition-colors"
              >
                <feature.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Vehicles</h2>
              <p className="text-muted-foreground">Explore our latest premium car collection</p>
            </div>
            <Link href="/shop">
              <Button variant="outline" className="hidden sm:flex gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="text-center sm:hidden">
            <Link href="/shop">
              <Button className="gap-2">
                View All Vehicles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Find Your Perfect Car?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Join thousands of satisfied customers who found their dream vehicle at AutoHub.
          </p>
          <Link href="/shop">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              Start Shopping
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
