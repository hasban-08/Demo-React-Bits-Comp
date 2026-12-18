// src/sections/Footer.tsx
// Footer: logo, quick links, address aur social icons
import { Code2, MapPin, Phone, Mail } from "lucide-react";

// Quick links: href navbar aur sections ke id se match karte hain
const quickLinks = [
    { label: "Home", href: "#hero" },
    { label: "Courses", href: "#services" },
    { label: "Bootcamp", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
];

// Courses ki list: yahan naya course add karna ho to ek line add karein
const courses = ["HTML & CSS", "JavaScript", "React", "Node & Express", "Full Stack", "Career Support"];

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black px-8 pb-8 pt-16 text-white md:px-16">
            <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
                {/* Column 1: logo aur short text */}
                <div>
                    <a href="#hero" className="flex items-center gap-3">
                        <Code2 className="h-8 w-8 text-orange-500" />
                        <span className="h-10 w-px bg-white/30" />
                        <span className="text-lg leading-tight">
                            Sheryians
                            <br />
                            Coding School
                        </span>
                    </a>
                    <p className="mt-6 text-white/60">
                        Practical IT training with real projects, expert mentors and career support.
                    </p>

                    {/* Social icons */}
                    <div className="mt-6 flex gap-4 text-sm">
                        <a href="#" className="rounded-full border border-white/20 px-4 py-2 hover:border-orange-500 hover:text-orange-500">
                            GitHub
                        </a>
                        <a href="#" className="rounded-full border border-white/20 px-4 py-2 hover:border-orange-500 hover:text-orange-500">
                            LinkedIn
                        </a>
                        <a href="#" className="rounded-full border border-white/20 px-4 py-2 hover:border-orange-500 hover:text-orange-500">
                            Instagram
                        </a>
                    </div>
                </div>

                {/* Column 2: quick links */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold">Quick Links</h3>
                    <ul className="space-y-3 text-white/60">
                        {quickLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className="transition hover:text-orange-500">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3: courses list */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold">Courses</h3>
                    <ul className="space-y-3 text-white/60">
                        {courses.map((course) => (
                            <li key={course}>
                                <a href="#services" className="transition hover:text-orange-500">
                                    {course}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 4: address aur contact */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold">Contact Us</h3>
                    <ul className="space-y-4 text-white/60">
                        <li className="flex items-start gap-3">
                            <MapPin className="mt-1 h-4 w-4 shrink-0 text-orange-500" />
                            <span>Your street address, City, Sindh, Pakistan</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                            <span>+92 000 0000000</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="h-4 w-4 shrink-0 text-orange-500" />
                            <span>info@example.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom line: copyright */}
            <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/40">
                © {new Date().getFullYear()} Sheryians Coding School. All rights reserved.
            </div>
        </footer>
    );
}