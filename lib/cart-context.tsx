'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Car } from './cars-data'
import { calculateTotal } from './cart-utils'

export interface CartItem {
  car: Car
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (car: Car, quantity?: number) => void
  removeFromCart: (carId: string) => void
  updateQuantity: (carId: string, quantity: number) => void
  clearCart: () => void
  total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch {
        setItems([])
      }
    }
    setMounted(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('cart', JSON.stringify(items))
    }
  }, [items, mounted])

  const addToCart = (car: Car, quantity: number = 1) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.car.id === car.id)
      if (existingItem) {
        return prevItems.map((item) =>
          item.car.id === car.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prevItems, { car, quantity }]
    })
  }

  const removeFromCart = (carId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.car.id !== carId))
  }

  const updateQuantity = (carId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(carId)
      return
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.car.id === carId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const total = calculateTotal(items)

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
