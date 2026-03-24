import { describe, it, expect } from 'vitest'
import { carsDatabase } from '../lib/cars-data'

describe('Cars Database Integrity', () => {
  it('should have a valid car database list', () => {
    expect(carsDatabase).toBeDefined()
    expect(Array.isArray(carsDatabase)).toBe(true)
    expect(carsDatabase.length).toBeGreaterThan(0)
  })

  it('should have unique IDs for all cars', () => {
    const ids = carsDatabase.map(car => car.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('should have positive prices and valid years', () => {
    carsDatabase.forEach(car => {
      expect(car.price, `Car ${car.id} price should be positive`).toBeGreaterThan(0)
      expect(car.year, `Car ${car.id} year should be valid`).toBeGreaterThanOrEqual(1900)
      expect(car.year).toBeLessThanOrEqual(new Date().getFullYear() + 1)
    })
  })

  it('should have valid image URLs starting with http', () => {
    carsDatabase.forEach(car => {
      expect(car.image, `Car ${car.id} image should be a URL`).toMatch(/^https?:\/\//)
    })
  })

  it('should have description with reasonable length', () => {
    carsDatabase.forEach(car => {
      expect(car.description.length, `Car ${car.id} description too short`).toBeGreaterThan(10)
    })
  })
})
