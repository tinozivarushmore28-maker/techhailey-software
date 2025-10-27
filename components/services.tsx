import { Code2Icon, SmartphoneIcon, GlobeIcon, CloudIcon } from "./icons"
import { Card } from "@/components/ui/card"

const services = [
  {
    icon: Code2Icon,
    title: "Custom Software Development",
    description: "Tailored solutions crafted to meet your unique business needs and goals.",
  },
  {
    icon: SmartphoneIcon,
    title: "Mobile App Development",
    description: "Powerful, responsive, and scalable mobile apps for Android and iOS.",
  },
  {
    icon: GlobeIcon,
    title: "Web Development",
    description: "Modern, fast, and secure websites built for performance and success.",
  },
  {
    icon: CloudIcon,
    title: "SaaS App Development",
    description: "From concept to deployment, we build scalable SaaS products that grow with your business.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0f2c] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00ffff]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#00ffff]">Services</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive software solutions designed to transform your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-white/5 backdrop-blur-sm border-white/10 p-8 hover:bg-white/10 hover:border-[#00ffff]/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 group"
            >
              <service.icon className="w-12 h-12 text-[#00ffff] mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-white mb-4 text-balance">{service.title}</h3>
              <p className="text-white/70 leading-relaxed text-pretty">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
