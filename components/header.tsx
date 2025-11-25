"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-accent/20 sticky top-0 z-50 bg-background/95 backdrop-blur">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-mono text-primary">
          {"<TwF />"}
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link href="#about" className="text-sm hover:text-primary transition-colors">
            ABOUT
          </Link>
          <Link href="#featured" className="text-sm hover:text-primary transition-colors">
            FEATURED
          </Link>
          <Link href="#contact" className="text-sm hover:text-primary transition-colors">
            CONTACT
          </Link>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col gap-1.5">
          <div className="w-6 h-1 bg-primary"></div>
          <div className="w-6 h-1 bg-primary"></div>
          <div className="w-6 h-1 bg-primary"></div>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-accent/20 md:hidden p-4 flex flex-col gap-4">
            <Link href="#about" className="text-sm hover:text-primary transition-colors">
              ABOUT
            </Link>
            <Link href="#featured" className="text-sm hover:text-primary transition-colors">
              FEATURED
            </Link>
            <Link href="#contact" className="text-sm hover:text-primary transition-colors">
              CONTACT
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
