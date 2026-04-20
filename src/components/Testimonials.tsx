export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Morgan",
      role: "Product Designer",
      text: "NovaPay completely changed the way I manage my finances. Clean, fast and intuitive.",
    },
    {
      name: "Sofia Mendes",
      role: "Freelancer",
      text: "Finally a financial tool that feels simple and not overwhelming.",
    },
    {
      name: "Daniel Costa",
      role: "Startup Founder",
      text: "The UI is on another level. It feels like a premium product.",
    },
  ]

  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold">
            What users are saying
          </h2>
          <p className="mt-4 text-gray-600">
            Real feedback from people using NovaPay.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition"
            >
              <p className="text-gray-700 text-sm">
                “{t.text}”
              </p>

              <div className="mt-6 border-t pt-4">
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}