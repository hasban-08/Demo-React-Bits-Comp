// src/sections/Services.tsx
// index.tsx se named export "Example" import ho raha hai
import { Example as LiquidLayout } from "../components/liquid-layout";

export default function Services() {
  return (
    // id="services" navbar ke "Courses" link se match karta hai
    <section id="services" className="bg-black px-8 py-24 text-white md:px-16">
      <p className="mb-3 text-sm tracking-[0.25em] text-orange-500">OUR COURSES</p>
      <h2 className="mb-12 text-4xl font-bold md:text-5xl">
        Select Course here and Enroll Now!
      </h2>

      {/* Component ko height chahiye, warna canvas 0 size ka hoga */}
      <div className="relative h-[120vh] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-black to-violet-950">
        <LiquidLayout />
      </div>
    </section>
  );
}