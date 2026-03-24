export interface Order {
  id: string
  items: any[]
  total: number
  shippingCountry: string
}

export function validateOrder(order: Order): boolean {
  if (!order) return false
  if (!order.items || order.items.length === 0) return false
  if (order.total < 0) return false
  return true
}

export function calculateShipping(total: number, country: string): number {
  if (total > 100000) return 0 // Free shipping for luxury cars
  if (country === 'FR') return 500
  if (country === 'US') return 1000
  if (country === 'CA') return 1200
  return 1500 // Rest of the world fallback
}
