'use client'

import React from 'react'

const Logo = () => {
  return (
    <div className="group inline-block bg-[#F4D03F] rounded-lg px-6 py-3 cursor-pointer transition-transform duration-300 hover:scale-105">
      <div className="flex gap-2 relative">
        {/* Back layer - Black shadow text */}
        <div className="absolute inset-0 flex gap-2" style={{ left: '-4px', bottom: '-4px', zIndex: 1 }}>
          <span 
            className="text-2xl font-bold tracking-[0.2em] uppercase text-black"
            style={{ fontFamily: "'Lilita One', cursive" }}
          >
            PIZZA
          </span>
          <span 
            className="text-2xl font-bold tracking-[0.2em] uppercase text-black"
            style={{ fontFamily: "'Lilita One', cursive" }}
          >
            HOUSE
          </span>
          <span 
            className="text-2xl font-bold tracking-[0.2em] uppercase text-black"
            style={{ fontFamily: "'Lilita One', cursive" }}
          >
            DELIGHT
          </span>
        </div>
        
        {/* Front layer - Light white text */}
        <div className="relative flex gap-2" style={{ zIndex: 2 }}>
          <span 
            className="text-2xl font-bold tracking-[0.2em] uppercase text-light-white"
            style={{ fontFamily: "'Lilita One', cursive" }}
          >
            PIZZA
          </span>
          <span 
            className="text-2xl font-bold tracking-[0.2em] uppercase text-light-white"
            style={{ fontFamily: "'Lilita One', cursive" }}
          >
            HOUSE
          </span>
          <span 
            className="text-2xl font-bold tracking-[0.2em] uppercase text-light-white"
            style={{ fontFamily: "'Lilita One', cursive" }}
          >
            DELIGHT
          </span>
        </div>
      </div>
    </div>
  )
}

export default Logo
