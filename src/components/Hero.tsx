import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="py-28">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-[1200px] mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-gray-500 mb-4">
            Trusted by modern finance teams
          </p>

          <h1 className="text-5xl font-semibold leading-tight tracking-tight">
            Manage your finances with clarity
          </h1>

          <p className="mt-6 text-gray-600 max-w-md leading-relaxed">
            A modern financial platform designed to help you track, analyze and grow your money with simplicity and confidence.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#2563EB] text-white px-6 py-3 rounded-lg text-sm hover:opacity-90 transition">
              Get Started
            </button>

            <button className="border border-gray-200 px-6 py-3 rounded-lg text-sm hover:border-gray-400 transition">
              Learn More
            </button>
          </div>

          <div className="mt-10 flex gap-8 text-sm text-gray-500">
            <div>
              <p className="font-semibold text-gray-900">+12k</p>
              users
            </div>
            <div>
              <p className="font-semibold text-gray-900">99.9%</p>
              uptime
            </div>
            <div>
              <p className="font-semibold text-gray-900">24/7</p>
              support
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="h-[420px] rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 shadow-sm relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-40" />
        </motion.div>

      </div>
    </section>
  )
}