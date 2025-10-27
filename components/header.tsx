"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0a0f2c]/95 backdrop-blur-md shadow-lg shadow-cyan-500/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white tracking-tight">
          TECHHAILEY SOFTWARE
        </Link>

        <nav className="flex items-center gap-8">
          <Link href="#home" className="text-white/90 hover:text-[#00ffff] transition-colors duration-300 font-medium">
            Home
          </Link>
          <Link
            href="#services"
            className="text-white/90 hover:text-[#00ffff] transition-colors duration-300 font-medium"
          >
            Services
          </Link>
          <Link href="#about" className="text-white/90 hover:text-[#00ffff] transition-colors duration-300 font-medium">
            About Us
          </Link>
          <Link
            href="#contact"
            className="text-white/90 hover:text-[#00ffff] transition-colors duration-300 font-medium"
          >
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  )
}
