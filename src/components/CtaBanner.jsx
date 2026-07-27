import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Leaf, Droplet } from "./Icons";

export default function CtaBanner() {
  return (
    <section className="relative mx-5 md:mx-8 my-24 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush via-blush-light to-gold-light px-6 py-16 md:py-20 text-center">
      <Leaf className="absolute -top-6 -left-6 w-28 h-28 text-cream/40 animate-float-slow" />
      <Droplet className="absolute bottom-0 right-8 w-20 h-20 text-cream/40 animate-float-medium" />

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-3xl md:text-5xl font-semibold text-ink max-w-2xl mx-auto"
      >
        Ready to meet your best skin (and hair, and signature scent)?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 text-ink/70 max-w-xl mx-auto"
      >
        Shop the full glow-getter lineup, or grab a one-on-one consultation with Harshita.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-4"
      >
        <Link
          to="/shop"
          className="rounded-full bg-ink px-8 py-3.5 font-semibold text-cream shadow-lg hover:scale-105 hover:animate-glow-pulse transition-transform"
        >
          Shop Now
        </Link>
        <Link
          to="/contact"
          className="rounded-full border-2 border-ink px-8 py-3.5 font-semibold text-ink hover:bg-ink hover:text-cream transition-colors"
        >
          Book a Consultation
        </Link>
      </motion.div>
    </section>
  );
}
