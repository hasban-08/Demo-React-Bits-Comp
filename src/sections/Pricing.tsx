// src/sections/Pricing.tsx
// SpotlightCard: install ke baad file ka naam aur export check karein
import SpotlightCard from "@/components/SpotlightCard";

// Plans ka data. Naya plan chahiye to yahan object add karein
const plans = [
  {
    name: "Starter",
    price: "PKR 15,000",
    period: "per course",
    features: ["Online classes", "Projects", "Certificate"],
  },
  {
    name: "Bootcamp",
    price: "PKR 45,000",
    period: "per program",
    features: ["Live mentoring", "Portfolio projects", "Career support", "Certificate"],
    highlight: true,
  },
  {
    name: "Offline",
    price: "PKR 60,000",
    period: "per program",
    features: ["On-campus classes", "1-on-1 mentoring", "Placement help", "Certificate"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-black px-8 py-24 text-white md:px-16">
      <p className="mb-3 text-sm tracking-[0.25em] text-orange-500">PRICING</p>
      <h2 className="mb-12 text-4xl font-bold md:text-5xl">Apna plan chunein</h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <SpotlightCard key={plan.name} className="p-8">
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="mt-4 text-4xl font-bold">{plan.price}</p>
            <p className="text-white/60">{plan.period}</p>

            <ul className="mt-6 space-y-3 text-white/80">
              {plan.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`mt-8 block rounded-full px-6 py-3 text-center font-semibold transition ${
                plan.highlight ? "bg-orange-600 hover:bg-orange-500" : "border border-white/30 hover:bg-white/10"
              }`}
            >
              Enroll Now
            </a>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}