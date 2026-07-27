import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import TestimonialCard from "../components/TestimonialCard";
import CtaBanner from "../components/CtaBanner";
import { testimonials } from "../data/content";
import { StarIcon } from "../components/Icons";

const avgRating = (
  testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
).toFixed(1);

export default function Reviews() {
  return (
    <div>
      <PageHero
        eyebrow="Client Diaries"
        title="Real Glow-Ups, Real Words"
        subtitle="Every review here is from a real glow-getter who trusted us with their routine."
        icon="leaf"
      />

      <section className="max-w-3xl mx-auto px-5 -mt-8 relative z-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white/80 shadow-sm p-6 flex items-center justify-center gap-4"
        >
          <div className="flex text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="w-6 h-6" filled={i < Math.round(avgRating)} />
            ))}
          </div>
          <span className="font-display text-2xl font-semibold text-ink">{avgRating} / 5</span>
          <span className="text-sm text-ink/60">from {testimonials.length}+ diary entries</span>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
