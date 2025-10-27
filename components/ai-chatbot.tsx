"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircleIcon, XIcon, SendIcon } from "./icons"

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi there 👋, I'm Hailey, your AI assistant. How can I help you today?",
    },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { role: "user", content: input }])

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Thank you for your message! I'm here to help you with information about our services, schedule consultations, or answer any questions you have about TECHHAILEY SOFTWARE.",
        },
      ])
    }, 1000)

    setInput("")
  }

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-[#00ffff] to-[#0099ff] text-[#0a0f2c] shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70 transition-all duration-300 hover:scale-110 z-50"
        >
          <MessageCircleIcon className="w-7 h-7" />
        </Button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-[#0a0f2c] border border-[#00ffff]/30 rounded-2xl shadow-2xl shadow-cyan-500/20 flex flex-col z-50 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-gradient-to-r from-[#00ffff]/10 to-[#0099ff]/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00ffff] to-[#0099ff] flex items-center justify-center">
                <MessageCircleIcon className="w-5 h-5 text-[#0a0f2c]" />
              </div>
              <div>
                <h3 className="font-bold text-white">Hailey AI</h3>
                <p className="text-xs text-white/60">Online</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <XIcon className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-[#00ffff] to-[#0099ff] text-[#0a0f2c]"
                      : "bg-white/10 text-white"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-white/10">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="bg-white/5 border-white/10 text-white placeholder:text-white/50 focus:border-[#00ffff]"
              />
              <Button
                onClick={handleSend}
                className="bg-gradient-to-r from-[#00ffff] to-[#0099ff] text-[#0a0f2c] hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <SendIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
