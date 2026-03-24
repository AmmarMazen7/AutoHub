import { describe, it, expect } from 'vitest'
import { calculateTotal, calculateTax, applyDiscount, ComputableItem } from '../lib/cart-utils'

describe('Cart Utilities', () => {
  describe('calculateTotal', () => {
    it('should calculate total for multiple items correctly', () => {
      const items: ComputableItem[] = [
        { car: { price: 100 }, quantity: 2 },
        { car: { price: 50 }, quantity: 1 }
      ]
      expect(calculateTotal(items)).toBe(250)
    })

    it('should return 0 for empty array', () => {
      expect(calculateTotal([])).toBe(0)
    })

    it('should handles undefined/null graciously', () => {
      // @ts-ignore
      expect(calculateTotal(null)).toBe(0)
    })

    it('should handle free cars (price 0) correctly', () => {
      const items: ComputableItem[] = [
        { car: { price: 0 }, quantity: 5 }
      ]
      expect(calculateTotal(items)).toBe(0)
    })
  })

  describe('calculateTax', () => {
    it('should calculate 20% tax by default', () => {
      expect(calculateTax(100)).toBe(20)
    })

    it('should calculate tax with custom rate', () => {
      expect(calculateTax(100, 0.1)).toBe(10)
    })

    it('should return 0 for negative totals', () => {
      expect(calculateTax(-100)).toBe(0)
    })
  })

  describe('applyDiscount', () => {
    it('should apply 10% discount for AUTOHUB10', () => {
      expect(applyDiscount(100, 'AUTOHUB10')).toBe(90)
    })

    it('should apply 20% discount for SUMMER20', () => {
      expect(applyDiscount(100, 'SUMMER20')).toBe(80)
    })

    it('should handle lowercase and spaces in code', () => {
      expect(applyDiscount(100, ' autohub10 ')).toBe(90)
    })

    it('should return original price for invalid code', () => {
      expect(applyDiscount(100, 'INVALID')).toBe(100)
    })

    it('should return 0 if total is 0 or negative', () => {
      expect(applyDiscount(0, 'AUTOHUB10')).toBe(0)
      expect(applyDiscount(-10, 'AUTOHUB10')).toBe(0)
    })
  })
})
