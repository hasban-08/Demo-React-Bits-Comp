// src/sections/Contact.tsx
// Grainient: install ke baad export naam check karein (default ya named)
import Grainient from "@/components/Grainient";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-black px-8 py-24 text-white md:px-16">
      {/* Layer 1: Grainient background, poore section par */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <Grainient />
      </div>

      {/* Layer 2: orange light overlay. Gradient ko halka orange light karta hai.
          pointer-events-none taake click Grainient tak jaye.
          Opacity kam zyada karke light ki strength control kar sakte hain */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-orange-500/30 via-orange-400/10 to-transparent" />

      {/* Layer 3: content, sab se upar */}
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm tracking-[0.25em] text-orange-400">CONTACT US</p>
        <h2 className="mb-6 text-4xl font-bold md:text-5xl">Book your place today</h2>
        <p className="mb-10 text-white/80">
          Send us your details or request a call, and our team will get back to you within 24 hours.
        </p>

        <form className="grid gap-4 text-left">
          <input
            className="rounded-xl border border-white/20 bg-black/40 px-4 py-3 outline-none backdrop-blur placeholder:text-white/50"
            placeholder="Your full name"
          />
          <input
            className="rounded-xl border border-white/20 bg-black/40 px-4 py-3 outline-none backdrop-blur placeholder:text-white/50"
            placeholder="Phone number"
          />
          <select className="rounded-xl border border-white/20 bg-black/40 px-4 py-3 outline-none backdrop-blur">
            <option>Choose a course</option>
            <option>HTML & CSS</option>
            <option>JavaScript</option>
            <option>React</option>
            <option>Full Stack</option>
          </select>
          <button
            type="submit"
            className="rounded-full bg-orange-500 px-6 py-3 font-semibold transition hover:bg-orange-400"
          >
            Request a Call
          </button>
        </form>
      </div>
    </section>
  );
}