export default function Footer() {
  return (
    <footer className="border-t mt-24">
      <div className="max-w-[1200px] mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h3 className="font-semibold text-lg">NovaPay</h3>
            <p className="mt-4 text-sm text-gray-600">
              Modern financial platform for clarity and control.
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-2">
            <p className="font-semibold text-black">Product</p>
            <p>Features</p>
            <p>Pricing</p>
            <p>Security</p>
          </div>

          <div className="text-sm text-gray-600 space-y-2">
            <p className="font-semibold text-black">Company</p>
            <p>About</p>
            <p>Careers</p>
            <p>Contact</p>
          </div>

          <div>
            <p className="font-semibold text-sm">Stay updated</p>
            <div className="mt-4 flex">
              <input
                className="border px-3 py-2 text-sm w-full rounded-l-lg"
                placeholder="Email"
              />
              <button className="bg-[#2563EB] text-white px-4 rounded-r-lg text-sm">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t pt-6 text-sm text-gray-500 flex justify-between">
          <p>© 2026 NovaPay</p>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>

      </div>
    </footer>
  )
}