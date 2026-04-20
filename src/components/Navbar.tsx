import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">

        <div className="font-semibold text-lg">NovaPay</div>

        {/* desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </nav>

        <button className="hidden md:block bg-[#2563EB] text-white px-5 py-2.5 rounded-lg text-sm">
          Get Started
        </button>

        {/* mobile button */}
        <button
          className="md:hidden text-sm"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4 text-sm text-gray-600">
          <a className="block" href="#">Features</a>
          <a className="block" href="#">Pricing</a>
          <a className="block" href="#">Contact</a>

          <button className="w-full bg-[#2563EB] text-white py-2 rounded-lg">
            Get Started
          </button>
        </div>
      )}
    </header>
  )
}