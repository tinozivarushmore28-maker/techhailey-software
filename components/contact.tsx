"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MailIcon, PhoneIcon } from "./icons"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#0d1438]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get In <span className="text-[#00ffff]">Touch</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Ready to start your project? Contact us today
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          <div className="space-y-6 md:space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00ffff]/10 flex-shrink-0 mt-1">
                <PhoneIcon className="w-5 md:w-6 h-5 md:h-6 text-[#00ffff]" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Phone</h3>
                <a
                  href="tel:0786187797"
                  className="text-white/70 hover:text-[#00ffff] transition-colors text-sm md:text-base"
                >
                  0786187797
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00ffff]/10 flex-shrink-0 mt-1">
                <MailIcon className="w-5 md:w-6 h-5 md:h-6 text-[#00ffff]" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Email</h3>
                <a
                  href="mailto:techhailey@gmail.com"
                  className="text-white/70 hover:text-[#00ffff] transition-colors text-sm md:text-base"
                >
                  techhailey@gmail.com
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <Input
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-white/5 border-white/10 text-white placeholder:text-white/50 focus:border-[#00ffff] text-sm md:text-base"
            />
            <Input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-white/5 border-white/10 text-white placeholder:text-white/50 focus:border-[#00ffff] text-sm md:text-base"
            />
            <Textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-white/5 border-white/10 text-white placeholder:text-white/50 focus:border-[#00ffff] min-h-[120px] md:min-h-[150px] text-sm md:text-base"
            />
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#00ffff] to-[#0099ff] text-[#0a0f2c] font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 text-sm md:text-base"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
