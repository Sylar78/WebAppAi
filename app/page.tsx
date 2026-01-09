import React from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Logo from '@/components/Logo'
import HeroSlider from '@/components/HeroSlider'
import StorySection from '@/components/StorySection'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <Header currentPage="home" transparent={true} />

      {/* Hero Section */}
      <HeroSlider />

      {/* Story Section */}
      <StorySection />

      {/* Footer */}
      <footer className="bg-custom-grey text-light-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-light-white/80">
              Serving authentic, handcrafted pizzas since 1993. Made with love, passion, and the finest ingredients.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent-yellow">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/menu" className="text-light-white/80 hover:text-accent-yellow transition-colors duration-300">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-light-white/80 hover:text-accent-yellow transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-light-white/80 hover:text-accent-yellow transition-colors duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-light-white/80 hover:text-accent-yellow transition-colors duration-300">
                  Order Online
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent-yellow">Contact Us</h3>
            <ul className="space-y-2 text-light-white/80">
              <li>123 Pizza Street</li>
              <li>Food City, FC 12345</li>
              <li>Phone: (555) 123-4567</li>
              <li>Email: info@pizzahousedelight.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-light-white/20 text-center text-light-white/60">
          <p>&copy; 2025 Pizza House Delight. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
