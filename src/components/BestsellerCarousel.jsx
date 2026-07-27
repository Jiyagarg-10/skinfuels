import { useRef } from "react";
import { bestsellers } from "../data/products";
import ProductCard from "./ProductCard";

export default function BestsellerCarousel() {
  const trackRef = useRef(null);

  function scrollBy(dir) {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 px-1 scroll-smooth [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {bestsellers.map((product, i) => (
          <div key={product.id} className="min-w-[280px] w-[280px] snap-start">
            <ProductCard product={product} index={i} />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-2">
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
          className="w-11 h-11 rounded-full border-2 border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-cream transition-colors"
        >
          ←
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          className="w-11 h-11 rounded-full border-2 border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-cream transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}
