// src/sections/Preloader.tsx
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
// Silk: smooth waves background. Export naam install ke baad check karein
// import Silk from "@/components/Silk";
// TrueFocus: words ko blur se focus mein laane wali animation
import TrueFocus from "@/components/TrueFocus";

interface PreloaderProps {
    onDone: () => void; // jab loading khatam ho to parent ko batata hai
}

export default function Preloader({ onDone }: PreloaderProps) {
    // percent: screen par dikhane wala number (0 se 100)
    const [percent, setPercent] = useState(0);
    // wrapRef: poori preloader layer, fade out ke liye
    const wrapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Loading ke dauran page scroll band rakhein
        document.body.style.overflow = "hidden";

        // GSAP sirf object ki values animate karta hai, isliye temporary object
        const counter = { val: 0 };

        // Do conditions: counter 100 ho aur page load complete ho
        let counterDone = false;
        let pageLoaded = document.readyState === "complete";

        // Dono conditions poori hon to preloader fade out ho
        const finish = () => {
            if (!counterDone || !pageLoaded) return;
            gsap.to(wrapRef.current, {
                opacity: 0,
                duration: 4.5,
                ease: "power2.inOut",
                onComplete: () => {
                    document.body.style.overflow = ""; // scroll wapas on
                    onDone();
                },
            });
        };

        // Window ka load event: images, fonts aur scripts load hone ke baad aata hai
        const onLoad = () => {
            pageLoaded = true;
            finish();
        };
        window.addEventListener("load", onLoad);

        // 0 se 100 tak counter. Har frame par state update hota hai
        const tween = gsap.to(counter, {
            val: 100,
            duration: 2.5,          // 2.5 second mein 0 se 100
            ease: "power1.inOut",
            onUpdate: () => setPercent(Math.round(counter.val)),
            onComplete: () => {
                counterDone = true;
                finish();
            },
        });

        // Cleanup: component band ho to listener aur tween saaf karein
        return () => {
            window.removeEventListener("load", onLoad);
            tween.kill();
            document.body.style.overflow = "";
        };
    }, [onDone]);

    return (
        <div
            ref={wrapRef}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
            {/* Silk background: poore screen par, peeche */}
            <div className="absolute inset-0">
              {/*  <Silk speed={3} scale={1} color="#3a3a4a" noiseIntensity={1} rotation={0} />*/}
            </div>

            {/* Center content: TrueFocus text aur percent */}
            <div className="relative z-10 flex flex-col items-center gap-6 text-center text-white">
                {/* sentence: woh words jo focus animation mein dikhenge */}
                <TrueFocus sentence="Loading Sheryians Coding School" />

                {/* 1 se 100 tak number */}
                <p className="text-6xl font-bold tabular-nums text-orange-500">{percent}%</p>
            </div>
        </div>
    );
}