'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const StorySection = () => {
  return (
    <section className="py-16 px-4 bg-light-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://img.freepik.com/photos-gratuite/ancien-chef-pizzeria-portrait-realiste-du-chef-au-travail-livrant-pizzas-fraiches-i_166373-6607.jpg"
              alt="Pizza chef at work"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-accent-red text-sm font-semibold uppercase tracking-wider">
                Our Story
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold text-custom-grey">
                Crafted with Passion
              </h2>
            </div>

            <div className="space-y-4 text-custom-grey/80 leading-relaxed">
              <p>
                For over 30 years, we've been crafting authentic pizzas that bring families and friends together. 
                Our journey began in a small kitchen with a simple dream: to create the perfect pizza using 
                time-honored recipes and the finest ingredients.
              </p>
              <p>
                Every pizza that leaves our kitchen is made with hand-tossed dough, prepared fresh daily, 
                and topped with premium ingredients sourced from local farmers and trusted suppliers. 
                Our wood-fired ovens reach the perfect temperature to create that signature crispy crust 
                and deliciously melted cheese that our customers love.
              </p>
              <p>
                Today, we remain committed to that same passion and dedication, ensuring every bite 
                delivers the authentic taste and quality that has made us a beloved part of the community.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Link href="/order" className="bg-accent-red hover:bg-accent-red/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                Order Now
              </Link>
              <Link href="/menu" className="border-2 border-accent-red text-accent-red hover:bg-accent-red hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StorySection
