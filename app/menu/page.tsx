'use client'

import React from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import HeroSlider from '@/components/HeroSlider'
import { useCart } from '@/contexts/CartContext'

const menuItems = [
  {
    category: 'Classic Pizzas',
    items: [
      { name: 'Margherita', description: 'Tomato sauce, mozzarella, fresh basil', price: '$12.99' },
      { name: 'Pepperoni', description: 'Tomato sauce, mozzarella, pepperoni', price: '$14.99' },
      { name: 'Hawaiian', description: 'Tomato sauce, mozzarella, ham, pineapple', price: '$13.99' },
      { name: 'Vegetarian', description: 'Tomato sauce, mozzarella, bell peppers, mushrooms, olives', price: '$13.99' },
    ]
  },
  {
    category: 'Specialty Pizzas',
    items: [
      { name: 'BBQ Chicken', description: 'BBQ sauce, mozzarella, grilled chicken, red onions', price: '$16.99' },
      { name: 'Meat Lovers', description: 'Tomato sauce, mozzarella, pepperoni, sausage, bacon, ham', price: '$17.99' },
      { name: 'Mediterranean', description: 'Tomato sauce, mozzarella, feta, olives, tomatoes, spinach', price: '$15.99' },
      { name: 'Supreme', description: 'Tomato sauce, mozzarella, pepperoni, sausage, peppers, onions, mushrooms', price: '$18.99' },
    ]
  }
]

export default function MenuPage() {
  const { addToCart } = useCart()

  const handleAddToCart = (item: { name: string; price: string; description: string }, categoryIndex: number, itemIndex: number) => {
    const id = categoryIndex * 100 + itemIndex // Create unique ID
    addToCart({
      id,
      name: item.name,
      price: parseFloat(item.price.replace('$', '')),
      description: item.description
    })
  }

  return (
    <main className="min-h-screen bg-light-white">
      {/* HeroSlider with Header and Shisha Finder */}
      <div className="relative">
        <HeroSlider />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
          <Header currentPage="menu" transparent />
          <div className="mt-32 text-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-4 justify-center">
                {/* Shisha Finder Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" className="w-12 h-12 text-accent-yellow drop-shadow-lg">
                  <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2" fill="#F4D03F" />
                  <path d="M16 10v8m0 0l-3 3m3-3l3 3" stroke="#B71C1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h1 className="text-5xl md:text-6xl font-bold text-light-white drop-shadow-lg">Shisha Finder</h1>
              </div>
              <p className="text-light-white/80 text-lg max-w-2xl mt-4">Find the best shisha spots and enjoy our delicious pizzas!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-accent-red text-sm font-semibold uppercase tracking-wider mb-2">
              Our Menu
            </h3>
            <h1 className="text-5xl md:text-6xl font-bold text-custom-grey mb-4">
              Delicious Pizzas
            </h1>
            <p className="text-custom-grey/70 text-lg max-w-2xl mx-auto">
              All pizzas are made with fresh dough, premium ingredients, and baked to perfection in our wood-fired oven.
            </p>
          </div>

          {menuItems.map((section, idx) => (
            <div key={idx} className="mb-12">
              <h2 className="text-3xl font-bold text-custom-grey mb-6 border-b-2 border-accent-yellow pb-2">
                {section.category}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-custom-grey">{item.name}</h3>
                      <span className="text-accent-red font-bold text-xl">{item.price}</span>
                    </div>
                    <p className="text-custom-grey/70">{item.description}</p>
                    <button 
                      onClick={() => handleAddToCart(item, idx, itemIdx)}
                      className="mt-4 bg-accent-red hover:bg-accent-red/90 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="text-center mt-12 p-8 bg-accent-yellow/10 rounded-lg">
            <h3 className="text-2xl font-bold text-custom-grey mb-4">Ready to Order?</h3>
            <Link href="/order" className="inline-block bg-accent-red hover:bg-accent-red/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Order Now
            </Link>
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
