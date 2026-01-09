'use client'

import React, { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'

export default function CartIcon() {
  const { cart, getTotalItems, removeFromCart, updateQuantity, getTotalPrice } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const totalItems = getTotalItems()

  return (
    <div className="relative">
      {/* Cart Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
        aria-label="Shopping cart"
      >
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        {/* Badge */}
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-accent-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Cart Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Content */}
          <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-2xl z-40 max-h-[600px] overflow-hidden flex flex-col">
            <div className="p-4 border-b border-custom-grey/10">
              <h3 className="text-lg font-bold text-custom-grey">Shopping Cart</h3>
            </div>

            {cart.length === 0 ? (
              <div className="p-8 text-center text-custom-grey/70">
                Your cart is empty
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {cart.map(item => (
                    <div key={item.id} className="bg-light-white rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h4 className="font-bold text-custom-grey text-sm">{item.name}</h4>
                          {item.description && (
                            <p className="text-xs text-custom-grey/60 mt-1">{item.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-accent-red hover:text-accent-red/80 ml-2"
                          aria-label="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 bg-custom-grey/10 hover:bg-custom-grey/20 rounded font-bold text-sm"
                          >
                            −
                          </button>
                          <span className="w-6 text-center font-semibold text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 bg-custom-grey/10 hover:bg-custom-grey/20 rounded font-bold text-sm"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold text-custom-grey text-sm">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-custom-grey/10 p-4 bg-light-white">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-custom-grey">Total:</span>
                    <span className="font-bold text-accent-red text-xl">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  <Link
                    href="/order"
                    onClick={() => setIsOpen(false)}
                    className="block w-full bg-accent-red hover:bg-accent-red/90 text-white text-center px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  )
}
