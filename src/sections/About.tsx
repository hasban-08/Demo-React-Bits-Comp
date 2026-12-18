// src/sections/About.tsx
import { useRef } from "react";
import gsap from "gsap";
// ScrollTrigger: scroll position ke hisaab se animations chalata hai
import { ScrollTrigger } from "gsap/ScrollTrigger";
// useGSAP: React ke liye GSAP hook, unmount par animations khud clean ho jati hain
import { useGSAP } from "@gsap/react";
// Icons: lucide-react (Navbar mein pehle se installed hai)
import { Code2, Briefcase, Users, Award, Check } from "lucide-react";
import AboutImage from "../images/about.jpg"

// Plugins ko register karna zaroori hai, warna ScrollTrigger kaam nahi karega
gsap.registerPlugin(useGSAP, ScrollTrigger);

// Bullet points jo right side par dikhengi. Naya point chahiye to yahan add karein
const highlights = [
  "Live mentoring sessions every week",
  "Portfolio-ready projects in every course",
  "Resume and LinkedIn review by industry experts",
  "Flexible online and offline batches",
];

// Feature cards ka data. Naya card chahiye to bas ek object add karein
const features = [
  {
    icon: Code2,
    title: "Hands-on Projects",
    text: "Build real applications from day one and add them directly to your portfolio.",
  },
  {
    icon: Briefcase,
    title: "Industry Mentors",
    text: "Learn from developers who work on production systems every day.",
  },
  {
    icon: Users,
    title: "Batch Community",
    text: "Join a strong network of learners who grow, compete, and help each other.",
  },
  {
    icon: Award,
    title: "Certificate",
    text: "Receive an official certificate on completion that you can add to your CV.",
  },
];

// Stats: value = target number, suffix = "+" ya "%" jaisa text jo number ke saath dikhega
const stats = [
  { value: 500, suffix: "+", label: "Students Trained" },
  { value: 40, suffix: "+", label: "Projects Delivered" },
  { value: 90, suffix: "%", label: "Placement Rate" },
];

export default function About() {
  // Section ka reference. useGSAP is ke andar sirf is section ke elements dhoondhta hai
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // 1. Heading: eyebrow text aur heading neeche se upar aayein
      gsap.from(".about-heading > *", {
        y: 50,                       // shuru mein 50px neeche
        opacity: 0,                  // shuru mein chhupa
        duration: 0.9,               // animation ki lambai
        stagger: 0.12,               // dono elements ke beech chhota sa fark
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 85%",          // jab heading viewport ke 85% par aaye
        },
      });

      // 2. Image reveal: image upar se neeche ki taraf khulti hui dikhegi (clip effect)
      gsap.from(".about-image-wrap", {
        clipPath: "inset(0 0 100% 0)", // shuru mein poori tarah band
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: ".about-image-wrap",
          start: "top 80%",
        },
      });

      // 3. Image parallax: scroll ke saath image thodi slow move karegi, depth ka effect
      gsap.to(".about-image", {
        yPercent: -10,               // image 10% upar move hogi
        ease: "none",                // linear movement, scroll ke saath smooth
        scrollTrigger: {
          trigger: ".about-image-wrap",
          start: "top bottom",       // jab wrapper screen ke neeche se enter kare
          end: "bottom top",         // jab wrapper screen ke upar se nikle
          scrub: true,               // scroll position ke saath exact sync
        },
      });

      // 4. Highlights: bullet points ek ke baad ek aayein
      gsap.from(".about-highlight", {
        x: -30,                      // left se andar aayein
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,                // har point 0.1 second ke fark se
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-highlights",
          start: "top 80%",
        },
      });

      // 5. Counters: stats 0 se target tak count karein
      // container ke andar ke stat elements lein, poore document ke nahi
      container.current?.querySelectorAll<HTMLElement>(".about-stat").forEach((el) => {
        // data-value attribute se target number lein
        const target = Number(el.dataset.value);

        // GSAP sirf object ki properties animate karta hai, isliye temporary object
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,               // 0 se target tak
          duration: 2,               // 2 second mein count poora
          ease: "power1.out",
          scrollTrigger: {
            trigger: el,             // yeh stat element dekha jayega
            start: "top 90%",
            once: true,              // sirf ek dafa, dobara scroll par nahi
          },
          // Har frame par text update karein. Math.round decimal hata deta hai
          onUpdate: () => {
            el.textContent = Math.round(counter.val) + (el.dataset.suffix ?? "");
          },
        });
      });

      // 6. Feature cards: ek ke baad ek stagger se aayein
      gsap.from(".about-card", {
        y: 70,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,               // har card 0.15 second ke fark se
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-grid",
          start: "top 80%",
        },
      });
    },
    // scope: animations sirf is section ke andar chalengi, aur unmount par cleanup hogi
    { scope: container }
  );

  return (
    <section
      ref={container}
      id="about"                       // navbar ke "Bootcamp" link se match karta hai
      className="bg-black px-8 py-24 text-white md:px-16"
    >
      {/* Heading area */}
      <div className="about-heading mb-16 max-w-3xl">
        <p className="mb-3 text-sm tracking-[0.25em] text-orange-500">
          ABOUT THE BOOTCAMP
        </p>
        <h2 className="text-4xl font-bold leading-tight md:text-5xl">
          Learn the skills. Build the portfolio. Get hired.
        </h2>
      </div>

      {/* Two columns: image left, content right (mobile par ek ke neeche ek) */}
      <div className="mb-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Image wrapper: overflow-hidden zaroori hai taake parallax image bahar na nikle */}
        <div className="about-image-wrap relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-orange-600/30 to-black shadow-2xl">
          {/* Image: scale-110 isliye taake parallax movement mein khaali jagah na dikhe.
              Image na ho to peechay wala gradient dikhega */}
          <img
            src={AboutImage}
            alt="Students learning in the Sheryians Coding School"
            className="about-image h-full w-full scale-110 object-cover"
          />
          {/* Badge: image ke upar chhota sa label */}
          <div className="absolute bottom-6 left-6 rounded-xl border border-white/10 bg-black/70 px-4 py-2 text-sm backdrop-blur">
            Hands-on learning, every day
          </div>
        </div>

        {/* Right side: text aur highlights */}
        <div>
          <p className="mb-4 text-lg text-white/70">
            Our bootcamp is built for people who want to start a career in tech
            without wasting years on theory. Every week you learn, build, and
            review real work with mentors who have shipped products themselves.
          </p>
          <p className="mb-8 text-lg text-white/70">
            Whether you are a complete beginner or already know some code, you
            will leave with projects you can show employers and the confidence
            to talk about them.
          </p>

          {/* Highlights list: .about-highlights trigger hai, .about-highlight stagger hote hain */}
          <ul className="about-highlights space-y-4">
            {highlights.map((point) => (
              <li key={point} className="about-highlight flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-600">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-white/90">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stats: data-value counter ka target hai, data-suffix ke saath dikhta hai */}
      <div className="mb-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="border-l-2 border-orange-500 pl-6">
            <p
              className="about-stat text-5xl font-bold"
              data-value={stat.value}
              data-suffix={stat.suffix}
            >
              0
            </p>
            <p className="mt-2 text-white/60">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Feature cards: .about-grid trigger hai, .about-card stagger hote hain */}
      {/* <div className="about-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="about-card rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/10"
            >
              <Icon className="mb-4 h-8 w-8 text-orange-500" />
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-white/60">{feature.text}</p>
            </div>
          );
        })}
      </div> */}
    </section>
  );
}