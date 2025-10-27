"use client"

import { useState, useEffect } from "react"

const slides = [
  {
    image: "/professional-black-software-developer-coding-on-co.jpg",
    title: "EMPOWERING BUSINESSES THROUGH SMART TECHNOLOGY",
  },
  {
    image: "/black-software-engineer-team-collaborating-on-code.jpg",
    title: "ENGINEERING THE FUTURE OF POSSIBILITIES",
  },
  {
    image: "/black-tech-professionals-working-together-on-softw.jpg",
    title: "WE BUILD SCALABLE, RELIABLE, AND SECURE SOLUTIONS",
  },
  {
    image: "/black-woman-software-developer-working-on-innovati.jpg",
    title: "DRIVING DIGITAL GROWTH WITH INNOVATION AND PRECISION",
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f2c]/70 via-[#0a0f2c]/50 to-[#0a0f2c]/90" />
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div
          className={`text-lg md:text-xl lg:text-2xl text-white transition-opacity duration-1000 max-w-5xl leading-tight font-bold ${
            currentSlide >= 0 ? "opacity-100" : "opacity-0"
          }`}
        >
          {slides[currentSlide].title}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-[#00ffff] w-8" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
