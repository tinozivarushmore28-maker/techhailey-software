import Header from "@/components/header"
import HeroSlider from "@/components/hero-slider"
import Services from "@/components/services"
import WhyChooseUs from "@/components/why-choose-us"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import AIChatbot from "@/components/ai-chatbot"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSlider />
      <Services />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <AIChatbot />
    </main>
  )
}
