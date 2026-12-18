// src/sections/Gallery.tsx
// Dome Gallery component: install ke baad file ka naam aur export check karein
import DomeGallery from "@/components/DomeGallery";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-black text-white px-8 py-24 md:px-16">
      <p className="mb-3 text-sm tracking-[0.25em] text-orange-500">GALLERY</p>
      <h2 className="mb-12 text-4xl font-bold md:text-5xl">
        Students ke projects aur campus life
      </h2>

      {/* Dome ko height chahiye, warna canvas ya images 0 size par honge */}
      <div className="relative h-[80vh] w-full overflow-hidden rounded-3xl">
        <DomeGallery />
      </div>
    </section>
  );
}