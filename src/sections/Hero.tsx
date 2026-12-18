import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
// Black hole component: index.tsx ka named export "Example"
import { Example as BlackHole } from "../components/optimized-black-hole";

const hasWebGPU = typeof navigator !== "undefined" && "gpu" in navigator;

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  // GSAP animations: text upar ki taraf animate hoga
  useGSAP(
    () => {
      gsap.from(".hero-sub", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" });
      gsap.from(".hero-title", { y: 60, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
      gsap.from(".hero-btn", { y: 20, opacity: 0, duration: 0.6, delay: 0.5, stagger: 0.15, ease: "power2.out" });
    },
    { scope: container }
  );

  return (
    // Section poori screen le. relative taake andar ki absolute layers isi ke hisaab se rahen
    <section ref={container} id="hero" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Layer 1: black hole, poori screen par */}
      <div className="absolute inset-0">
        {hasWebGPU ? (
          <BlackHole />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-[#1a1a2e] to-black" />
        )}
      </div>

      {/* Layer 2: text, black hole ke upar. pointer-events-none taake mouse black hole tak pahunche */}
      {/* pt-24 navbar ki jagah chhodta hai, text center mein rehta hai */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-start justify-center px-6 pt-24 text-left text-white md:px-16">
        <p className="hero-sub mb-4 text-sm tracking-[0.25em] text-orange-500">
          SHERYIANS CODING SCHOOL
        </p>

        <h1 className="hero-title max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Learn IT skills that get you hired
        </h1>

        <p className="hero-sub mt-6 max-w-2xl text-lg text-white/70">
          Web development, bootcamps and offline programs designed to prepare
          you for real jobs, with hands-on projects and expert mentors.
        </p>

        {/* Buttons par pointer-events-auto taake click ho sakein */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#services"
            className="hero-btn pointer-events-auto rounded-full bg-orange-600 px-7 py-3 font-semibold transition hover:bg-orange-500"
          >
            Explore Courses
          </a>
          <a
            href="#contact"
            className="hero-btn pointer-events-auto rounded-full border border-white/30 px-7 py-3 transition hover:bg-white/10"
          >
            Request Call
          </a>
        </div>
      </div>
    </section>
  );
}