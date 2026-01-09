import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-light-white">
      {/* Header */}
      <Header currentPage="about" />

      {/* About Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-accent-red text-sm font-semibold uppercase tracking-wider mb-2">
              About Us
            </h3>
            <h1 className="text-5xl md:text-6xl font-bold text-custom-grey mb-4">
              Our Story
            </h1>
          </div>

          {/* Story Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://img.freepik.com/photos-gratuite/ancien-chef-pizzeria-portrait-realiste-du-chef-au-travail-livrant-pizzas-fraiches-i_166373-6607.jpg"
                alt="Pizza chef at work"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-custom-grey">
                30 Years of Passion
              </h2>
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
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-accent-red rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">🍕</span>
              </div>
              <h3 className="text-xl font-bold text-custom-grey mb-3">Quality Ingredients</h3>
              <p className="text-custom-grey/70">
                We use only the freshest, highest quality ingredients in every pizza we make.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-accent-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-bold text-custom-grey mb-3">Expert Craftsmanship</h3>
              <p className="text-custom-grey/70">
                Our master chefs have perfected the art of pizza making over decades.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-custom-grey mb-3">Made with Love</h3>
              <p className="text-custom-grey/70">
                Every pizza is crafted with passion and care for our valued customers.
              </p>
            </div>
          </div>

          <div className="text-center p-8 bg-accent-yellow/10 rounded-lg">
            <h3 className="text-2xl font-bold text-custom-grey mb-4">Ready to Experience Our Pizza?</h3>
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
