import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Testimonials from "./components/Testimonials"
import Pricing from "./components/Pricing"
import Footer from "./components/Footer"

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [dark])

  return (
    <div>
      {/* Dark mode toggle */}
      <button
        onClick={() => setDark(!dark)}
        className="fixed bottom-6 right-6 z-50 px-4 py-2 text-sm rounded-full bg-gray-900 text-white hover:opacity-80"
      >
        {dark ? "Light" : "Dark"}
      </button>

      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  )
}