import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/PageHero";
import ProductCard from "../components/ProductCard";
import { categories, concerns, products } from "../data/products";
import { Icon } from "../components/Icons";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeConcern, setActiveConcern] = useState(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      const concernMatch = !activeConcern || p.concerns.includes(activeConcern);
      return catMatch && concernMatch;
    });
  }, [activeCategory, activeConcern]);

  return (
    <div>
      <PageHero
        eyebrow="Shop"
        title="Find Your New Favorite"
        subtitle="Skincare, haircare & fragrances — all organic, all vegan, all you."
        icon="droplet"
      />

      <section className="max-w-7xl mx-auto px-5 md:px-8 -mt-10 relative z-10">
        <div className="grid sm:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setActiveCategory(activeCategory === cat.id ? "all" : cat.id)
              }
              className={`rounded-3xl p-6 text-left shadow-sm border-2 transition-all hover:scale-[1.02] ${
                activeCategory === cat.id
                  ? "bg-blush border-gold"
                  : "bg-white/70 border-transparent hover:border-blush"
              }`}
            >
              <Icon name={cat.icon} className="w-10 h-10 mb-3 text-blush-dark" />
              <h3 className="font-display text-xl font-semibold text-ink">{cat.label}</h3>
              <p className="text-sm text-ink/60 mt-1">{cat.blurb}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-12">
        <p className="text-center uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-4">
          Shop by Concern
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveConcern(null)}
            className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
              !activeConcern
                ? "bg-ink text-cream border-ink"
                : "border-blush-light text-ink/70 hover:border-gold"
            }`}
          >
            All Concerns
          </button>
          {concerns.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveConcern(activeConcern === c.id ? null : c.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors flex items-center gap-1.5 ${
                activeConcern === c.id
                  ? "bg-ink text-cream border-ink"
                  : "border-blush-light text-ink/70 hover:border-gold"
              }`}
            >
              <Icon name={c.icon} className="w-4 h-4" /> {c.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${activeConcern}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-24"
          >
            {filtered.length > 0 ? (
              filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
            ) : (
              <p className="col-span-full text-center text-ink/60 py-16">
                No products match that combo yet — try a different filter!
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
