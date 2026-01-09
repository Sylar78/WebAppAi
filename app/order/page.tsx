'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import { useCart } from '@/contexts/CartContext'

const pizzas = [
  { id: 1, name: 'Margherita', price: 12.99, description: 'Tomato sauce, mozzarella, fresh basil' },
  { id: 2, name: 'Pepperoni', price: 14.99, description: 'Tomato sauce, mozzarella, pepperoni' },
  { id: 3, name: 'BBQ Chicken', price: 16.99, description: 'BBQ sauce, mozzarella, grilled chicken, red onions' },
  { id: 4, name: 'Vegetarian', price: 13.99, description: 'Tomato sauce, mozzarella, bell peppers, mushrooms, olives' },
  { id: 5, name: 'Meat Lovers', price: 17.99, description: 'Tomato sauce, mozzarella, pepperoni, sausage, bacon, ham' },
  { id: 6, name: 'Supreme', price: 18.99, description: 'Tomato sauce, mozzarella, pepperoni, sausage, peppers, onions, mushrooms' },
]

export default function OrderPage() {
  const { cart, addToCart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup')

  const handleAddToCart = (pizza: typeof pizzas[0]) => {
    addToCart({
      id: pizza.id,
      name: pizza.name,
      price: pizza.price,
      description: pizza.description
    })
  }

  const total = getTotalPrice()

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }
    alert(`Order placed successfully!\nTotal: $${(orderType === 'delivery' ? total + 3.99 : total).toFixed(2)}\nOrder Type: ${orderType}`)
    clearCart()
  }

  return (
    <main className="min-h-screen bg-light-white">
      {/* Header */}
      <Header currentPage="order" />

      {/* Order Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-custom-grey mb-8 text-center">
            Place Your Order
          </h1>

          {/* Order Type Selection */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setOrderType('pickup')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                orderType === 'pickup'
                  ? 'bg-accent-red text-white'
                  : 'bg-white text-custom-grey border-2 border-custom-grey/20 hover:border-accent-red'
              }`}
            >
              🏪 Pickup
            </button>
            <button
              onClick={() => setOrderType('delivery')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                orderType === 'delivery'
                  ? 'bg-accent-red text-white'
                  : 'bg-white text-custom-grey border-2 border-custom-grey/20 hover:border-accent-red'
              }`}
            >
              🚚 Delivery
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Pizza Menu */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-2xl font-bold text-custom-grey mb-6">Select Your Pizzas</h2>
              {pizzas.map(pizza => (
                <div key={pizza.id} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-custom-grey">{pizza.name}</h3>
                      <p className="text-custom-grey/70 text-sm">{pizza.description}</p>
                    </div>
                    <span className="text-accent-red font-bold text-xl">${pizza.price.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(pizza)}
                    className="mt-4 bg-accent-red hover:bg-accent-red/90 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>

            {/* Cart */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-lg sticky top-4">
                <h2 className="text-2xl font-bold text-custom-grey mb-6">Your Cart</h2>
                {cart.length === 0 ? (
                  <p className="text-custom-grey/70 text-center py-8">Your cart is empty</p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {cart.map(item => (
                        <div key={item.id} className="border-b border-custom-grey/10 pb-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-custom-grey">{item.name}</h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-accent-red hover:text-accent-red/80 text-sm"
                            >
                              ✕
                            </button>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 bg-custom-grey/10 hover:bg-custom-grey/20 rounded-full font-bold"
                              >
                                −
                              </button>
                              <span className="w-8 text-center font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 bg-custom-grey/10 hover:bg-custom-grey/20 rounded-full font-bold"
                              >
                                +
                              </button>
                            </div>
                            <span className="font-bold text-custom-grey">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t-2 border-custom-grey/20 pt-4 mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-custom-grey">Subtotal:</span>
                        <span className="font-bold">${total.toFixed(2)}</span>
                      </div>
                      {orderType === 'delivery' && (
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-custom-grey">Delivery Fee:</span>
                          <span className="font-bold">$3.99</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center text-xl font-bold text-custom-grey">
                        <span>Total:</span>
                        <span className="text-accent-red">
                          ${(orderType === 'delivery' ? total + 3.99 : total).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full bg-accent-red hover:bg-accent-red/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
                    >
                      Checkout
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-custom-grey text-light-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-light-white/60">&copy; 2025 Pizza House Delight. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
