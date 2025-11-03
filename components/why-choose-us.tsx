import { LightbulbIcon, ZapIcon, TrendingUpIcon } from "./icons"

const features = [
  {
    icon: LightbulbIcon,
    title: "Innovation & Quality",
    description: "Cutting-edge solutions built with the latest technologies",
  },
  {
    icon: ZapIcon,
    title: "Fast Delivery",
    description: "Agile development process ensuring timely project completion",
  },
  {
    icon: TrendingUpIcon,
    title: "Scalable Solutions",
    description: "Future-proof architecture that grows with your business",
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-[#0a0f2c] to-[#0d1438]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#00ffff]">Us</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            We deliver excellence through innovation, speed, and scalability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 md:p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-[#00ffff]/50 transition-all duration-300 hover:scale-105"
            >
              <div className="inline-flex items-center justify-center w-14 md:w-16 h-14 md:h-16 rounded-full bg-[#00ffff]/10 mb-4 md:mb-6">
                <feature.icon className="w-7 md:w-8 h-7 md:h-8 text-[#00ffff]" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed text-sm md:text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
