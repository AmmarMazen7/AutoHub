import Link from 'next/link'
import { Award, Heart, ShieldCheck, Smile } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            About AutoHub
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            We are redefining the automotive marketplace by delivering premium experiences and connecting people with their dream vehicles.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2024, AutoHub began with a simple vision: to make buying a premium vehicle as seamless and transparent as possible. We noticed that the traditional car buying experience could often be stressful and time-consuming.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We set out to change that by leveraging technology to offer a curated selection of the finest vehicles, backed by rigorous inspections and a commitment to customer satisfaction. Today, we are proud to serve thousands of happy customers nationwide.
              </p>
              <Link href="/shop">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Explore Our Collection
                </Button>
              </Link>
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80"
                alt="AutoHub Dealership"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16 text-foreground">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Quality First',
                description: 'We rigorously inspect every vehicle to ensure it meets our highest standards of excellence.',
              },
              {
                icon: Heart,
                title: 'Customer Centric',
                description: 'Your satisfaction is our priority. We go above and beyond to make your experience exceptional.',
              },
              {
                icon: ShieldCheck,
                title: 'Absolute Transparency',
                description: 'No hidden fees, no surprises. We provide full history and condition reports for every car.',
              },
              {
                icon: Smile,
                title: 'Seamless Experience',
                description: 'From browsing to delivery, we make the process smooth, fast, and enjoyable.',
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 border border-border text-center hover:border-accent transition-colors"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Next Ride?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Browse our inventory and experience the AutoHub difference today.
          </p>
          <Link href="/shop">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Shop Cars Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
