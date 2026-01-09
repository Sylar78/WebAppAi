'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert('Thank you for contacting us! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen bg-light-white">
      {/* Header */}
      <Header currentPage="contact" />

      {/* Contact Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-accent-red text-sm font-semibold uppercase tracking-wider mb-2">
              Get In Touch
            </h3>
            <h1 className="text-5xl md:text-6xl font-bold text-custom-grey mb-4">
              Contact Us
            </h1>
            <p className="text-custom-grey/70 text-lg max-w-2xl mx-auto">
              Have a question or feedback? We'd love to hear from you!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-custom-grey mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-custom-grey font-semibold mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-custom-grey/20 rounded-lg focus:outline-none focus:border-accent-red transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-custom-grey font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-custom-grey/20 rounded-lg focus:outline-none focus:border-accent-red transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-custom-grey font-semibold mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-custom-grey/20 rounded-lg focus:outline-none focus:border-accent-red transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-custom-grey font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-custom-grey/20 rounded-lg focus:outline-none focus:border-accent-red transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent-red hover:bg-accent-red/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-custom-grey mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl">📍</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-custom-grey mb-1">Address</h3>
                      <p className="text-custom-grey/70">
                        123 Pizza Street<br />
                        Food City, FC 12345
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl">📞</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-custom-grey mb-1">Phone</h3>
                      <p className="text-custom-grey/70">(555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-dark-green rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl">✉️</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-custom-grey mb-1">Email</h3>
                      <p className="text-custom-grey/70">info@pizzahousedelight.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent-red rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl">🕐</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-custom-grey mb-1">Hours</h3>
                      <p className="text-custom-grey/70">
                        Mon-Thu: 11:00 AM - 10:00 PM<br />
                        Fri-Sat: 11:00 AM - 11:00 PM<br />
                        Sunday: 12:00 PM - 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-accent-yellow/10 rounded-lg p-8">
                <h3 className="text-xl font-bold text-custom-grey mb-4">Ready to Order?</h3>
                <p className="text-custom-grey/70 mb-4">
                  Skip the wait and order online for pickup or delivery!
                </p>
                <Link href="/order" className="inline-block bg-accent-red hover:bg-accent-red/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Order Now
                </Link>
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
