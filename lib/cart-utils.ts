export interface ComputableItem {
  car: {
    price: number
  }
  quantity: number
}

export function calculateTotal(items: ComputableItem[]): number {
  if (!items || items.length === 0) return 0
  return items.reduce(
    (sum, item) => sum + item.car.price * item.quantity,
    0
  )
}

export function calculateTax(total: number, taxRate: number = 0.2): number {
  if (total < 0) return 0
  return total * taxRate
}

export function applyDiscount(total: number, code: string): number {
  if (total <= 0) return 0
  const normalizedCode = code.toUpperCase().trim()
  
  if (normalizedCode === 'AUTOHUB10') {
    return total * 0.9 // 10% off
  }
  if (normalizedCode === 'SUMMER20') {
    return total * 0.8 // 20% off
  }
  return total
}
