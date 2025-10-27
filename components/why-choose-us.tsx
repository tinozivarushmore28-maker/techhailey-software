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
    <section id="about" className="py-24 bg-gradient-to-b from-[#0a0f2c] to-[#0d1438]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#00ffff]">Us</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            We deliver excellence through innovation, speed, and scalability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-[#00ffff]/50 transition-all duration-300 hover:scale-105"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00ffff]/10 mb-6">
                <feature.icon className="w-8 h-8 text-[#00ffff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
