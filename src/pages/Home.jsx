import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FloatingParticles from "../components/FloatingParticles";
import AnimatedCounter from "../components/AnimatedCounter";
import BestsellerCarousel from "../components/BestsellerCarousel";
import TestimonialCard from "../components/TestimonialCard";
import CtaBanner from "../components/CtaBanner";
import RoutineQuiz from "../quiz/RoutineQuiz";
import { site } from "../data/site";
import { testimonials, ingredientsGood } from "../data/content";
import { Leaf, Icon } from "../components/Icons";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blush-light via-cream to-cream">
        <FloatingParticles />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1.5 text-sm font-medium text-blush-dark mb-6"
          >
            <Leaf className="w-4 h-4" /> 100% Organic · Vegan · Chemical-Free
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-display text-5xl md:text-7xl font-semibold text-ink leading-[1.05]"
          >
            {site.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-6 text-lg md:text-xl text-ink/70 max-w-xl mx-auto"
          >
            {site.subtagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/shop"
              className="rounded-full bg-gold px-8 py-4 font-semibold text-cream shadow-lg hover:scale-105 hover:animate-glow-pulse transition-transform"
            >
              Shop Now
            </Link>
            <Link
              to="/contact"
              className="rounded-full border-2 border-ink px-8 py-4 font-semibold text-ink hover:bg-ink hover:text-cream transition-colors"
            >
              Book a Consultation
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink/40 text-sm"
        >
          scroll ↓
        </motion.div>
      </section>

      {/* Ingredient highlight strip */}
      <section className="py-16 bg-cream overflow-hidden">
        <p className="text-center uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-8">
          Star Ingredients
        </p>
        <div className="flex gap-10 animate-[marquee_28s_linear_infinite] w-max px-6">
          {[...ingredientsGood, ...ingredientsGood].map((ing, i) => (
            <div key={i} className="flex flex-col items-center w-32 text-center shrink-0">
              <Icon name={ing.icon} className="w-10 h-10 mb-2 text-blush-dark" />
              <span className="font-semibold text-sm text-ink">{ing.name}</span>
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* Bestsellers */}
      <section className="py-16 px-5 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-3">
            Fan Favorites
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            Our Bestsellers
          </h2>
        </div>
        <BestsellerCarousel />
      </section>

      {/* Why chemical-free strip */}
      <section className="py-16 px-5 md:px-8 bg-blush-light/40">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-3">
              Why Chemical-Free?
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-4">
              Your skin deserves ingredients it recognizes.
            </h2>
            <p className="text-ink/70 leading-relaxed">
              No parabens, no sulfates, no synthetic fragrance — just plant-powered
              formulas your skin (and conscience) can trust. Every Skinfuels product
              is handcrafted in small batches with ingredients we could eat.
            </p>
            <Link
              to="/about"
              className="inline-block mt-6 font-semibold text-gold hover:text-blush-dark transition-colors"
            >
              See what's NOT in our products →
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {site.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/70 p-6 text-center shadow-sm"
              >
                <AnimatedCounter value={s.value} suffix={s.suffix} />
                <p className="mt-2 text-sm text-ink/60">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Routine Quiz centerpiece */}
      <section className="py-24 px-5 md:px-8">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-3">
            Not Sure Where to Start?
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink">
            Build Your Glow Routine
          </h2>
          <p className="text-ink/70 mt-3 max-w-lg mx-auto">
            Answer three fun questions and we'll match you to your perfect product.
          </p>
        </div>
        <RoutineQuiz />
      </section>

      {/* Reviews teaser */}
      <section className="py-16 px-5 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-3">
            Client Diaries
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            Real Glow-Ups, Real Words
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/reviews"
            className="font-semibold text-gold hover:text-blush-dark transition-colors"
          >
            Read all client diaries →
          </Link>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
