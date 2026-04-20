import { motion } from "framer-motion"
import { BarChart3, Zap, Shield } from "lucide-react"
import { fadeUp } from "../animations"

export default function Features() {
  const items = [
    {
      title: "Smart Analytics",
      desc: "Track spending and understand financial behavior in real time.",
      icon: BarChart3,
    },
    {
      title: "Instant Transfers",
      desc: "Send and receive money instantly with zero friction.",
      icon: Zap,
    },
    {
      title: "Bank-Level Security",
      desc: "Your data is encrypted and protected at all times.",
      icon: Shield,
    },
  ]

  return (
    <section className="py-32">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold">
            Designed for clarity and control
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to manage your finances efficiently.
          </p>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 items-stretch"
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="
                p-6 
                border border-gray-100 
                rounded-2xl 
                bg-white
                hover:shadow-lg 
                hover:-translate-y-1 
                transition-all duration-300
              "
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 mb-4">
                <item.icon size={18} className="text-gray-700" />
              </div>

              <h3 className="font-semibold text-lg">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}