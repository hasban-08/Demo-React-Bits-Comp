import { Code2, Phone } from "lucide-react";
const links = [
    { label: "Home", href: "#hero" },
    { label: "Courses", href: "#services" },
    { label: "Bootcamp", href: "#about" },
    { label: "Offline Programs", href: "#contact" },
];

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-sm">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <a href="#hero" className="flex items-center gap-3 text-white">
                    <Code2 className="h-8 w-8" />
                    <span className="h-10 w-px bg-white/30" />
                    <span className="text-lg leading-light">
                        Sheriyans
                        <br />
                        Coding School
                    </span>
                </a>

                {/* Center Links */}

                <ul className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 md:flex">
                    {links.map((link, i) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className={`rounded-lg px-4 py-1.5 text-sm transition ${i === 0 ? "text-white" : "text-white/60 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Buttons */}

                <div className="flex items-center gap-6">
                    <a 
                    href="#contact"
                    className="flex items-center gap-2 rounded-full border border-orange-500/70 bg-orange-600/20 px-4 py-2 text-sm text-white transition hover:bg-orange-600/40">
                        <Phone className="h-4 w-4"/>
                        Request Call
                    </a>
                    <a href="#contact" className="text-sm text-white hover:text-white/70">
                    Sign In
                    </a>
                </div>

            </nav>
        </header>
    )
}