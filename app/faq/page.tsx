'use client'

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

const faqCategories = [
  {
    title: 'General Questions',
    questions: [
      {
        id: 'item-1',
        question: 'How do I buy a car on AutoHub?',
        answer: 'To buy a car, simply browse our inventory, select the vehicle you like, and click "Add to Cart". You can then proceed to checkout to enter your details and payment method.',
      },
      {
        id: 'item-2',
        question: 'Are the prices negotiable?',
        answer: 'Our prices are competitive and fixed to ensure a transparent and stress-free buying experience for all customers.',
      },
      {
        id: 'item-3',
        question: 'Do you offer financing options?',
        answer: 'Yes, we partner with major financial institutions to offer competitive financing rates. You can apply for financing during the checkout process.',
      },
    ],
  },
  {
    title: 'Shipping & Delivery',
    questions: [
      {
        id: 'item-4',
        question: 'Do you offer nationwide delivery?',
        answer: 'Yes, we offer door-to-door delivery across the country. Shipping costs vary based on distance and vehicle type.',
      },
      {
        id: 'item-5',
        question: 'How long does delivery take?',
        answer: 'Typical delivery times range from 3 to 10 business days depending on your location and the processing of paperwork.',
      },
      {
        id: 'item-6',
        question: 'Can I pick up the car in person?',
        answer: 'Absolutely! You can arrange to pick up your vehicle from our main showroom during business hours.',
      },
    ],
  },
  {
    title: 'Warranty & Returns',
    questions: [
      {
        id: 'item-7',
        question: 'Is there a warranty on the cars?',
        answer: 'All our vehicles come with a standard 90-day/3,000-mile limited warranty. Extended warranty options are also available.',
      },
      {
        id: 'item-8',
        question: 'What is your return policy?',
        answer: 'We offer a 7-day or 500-mile money-back guarantee. If you are not satisfied with your purchase, you can return it for a full refund.',
      },
      {
        id: 'item-9',
        question: 'Are vehicle history reports available?',
        answer: 'Yes, full CARFAX or AutoCheck reports are provided free of charge for every vehicle in our inventory.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Find answers to common questions about buying, shipping, and owning a vehicle with AutoHub.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqCategories.map((category, index) => (
              <div key={index}>
                <h2 className="text-2xl font-bold mb-6 text-foreground border-b pb-2">
                  {category.title}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="text-base font-semibold text-foreground hover:no-underline hover:text-accent">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
