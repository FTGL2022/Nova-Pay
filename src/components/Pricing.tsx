export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      desc: "Basic financial tracking.",
      features: ["Analytics", "Manual tracking", "Support"],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "€9/mo",
      desc: "For professionals.",
      features: ["Advanced analytics", "Transfers", "Priority support"],
      highlighted: true,
    },
    {
      name: "Business",
      price: "€29/mo",
      desc: "For teams.",
      features: ["Team accounts", "Full suite", "Dedicated support"],
      highlighted: false,
    },
  ]

  return (
    <section className="py-32">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold">
            Simple pricing
          </h2>
          <p className="mt-4 text-gray-600">
            Choose the plan that fits you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`
                p-6 rounded-2xl border transition
                ${p.highlighted
                  ? "bg-gray-900 text-white scale-105"
                  : "bg-white border-gray-100 hover:shadow-lg"
                }
              `}
            >
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-3xl font-bold mt-2">{p.price}</p>
              <p className="mt-2 text-sm opacity-70">{p.desc}</p>

              <ul className="mt-6 text-sm space-y-2">
                {p.features.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>

              <button className="mt-8 w-full py-3 rounded-lg bg-[#2563EB] text-white text-sm hover:opacity-90">
                Get Started
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}