import { useCallback, useState } from "react";
import Preloader from "./sections/Preloader";
import Navbar from "./components/navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import Gallery from "./sections/Gallery";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  // loading true: preloader dikhega
  const [loading, setLoading] = useState(true);
  // useCallback: function ek hi rahe taake preloader ka effect baar baar na chale
  const handleDone = useCallback(() => setLoading(false), []);

  return (
    <>
      {/* Preloader poori screen par overlay hai, jab tak loading true ho */}
      {loading && <Preloader onDone={handleDone} />}

      <Navbar />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}