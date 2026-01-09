'use client'

import React from 'react'
import Link from 'next/link'
import Logo from '@/components/Logo'
import CartIcon from '@/components/CartIcon'
import LanguageSwitcher from '@/components/LanguageSwitcher'

interface HeaderProps {
  currentPage?: 'home' | 'menu' | 'about' | 'contact' | 'order'
  transparent?: boolean
}

export default function Header({ currentPage = 'home', transparent = false }: HeaderProps) {
  const baseClasses = transparent 
    ? "absolute top-0 left-0 right-0 z-20 py-6 px-4"
    : "bg-custom-grey py-6 px-4 shadow-lg"

  const linkBaseClasses = transparent ? "text-white" : "text-light-white"
  const linkHoverClasses = "hover:text-accent-yellow transition-colors duration-300 font-semibold"

  return (
    <header className={baseClasses}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          <Link 
            href="/" 
            className={`${linkBaseClasses} ${currentPage === 'home' ? 'text-accent-yellow' : ''} ${linkHoverClasses}`}
          >
            Home
          </Link>
          <Link 
            href="/menu" 
            className={`${linkBaseClasses} ${currentPage === 'menu' ? 'text-accent-yellow' : ''} ${linkHoverClasses}`}
          >
            Menu
          </Link>
          <Link 
            href="/about" 
            className={`${linkBaseClasses} ${currentPage === 'about' ? 'text-accent-yellow' : ''} ${linkHoverClasses}`}
          >
            About
          </Link>
          <Link 
            href="/contact" 
            className={`${linkBaseClasses} ${currentPage === 'contact' ? 'text-accent-yellow' : ''} ${linkHoverClasses}`}
          >
            Contact
          </Link>
          <Link 
            href="/order" 
            className="bg-accent-red hover:bg-accent-red/90 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300"
          >
            Order Online
          </Link>
          <CartIcon />
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}
