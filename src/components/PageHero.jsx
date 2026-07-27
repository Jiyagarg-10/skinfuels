import { motion } from "framer-motion";
import { Leaf, Droplet, Butterfly } from "./Icons";

const ICONS = { leaf: Leaf, droplet: Droplet, butterfly: Butterfly };

export default function PageHero({ eyebrow, title, subtitle, icon = "leaf" }) {
  const Icon = ICONS[icon] ?? Leaf;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush-light/60 to-cream px-5 md:px-8 pt-16 pb-20 text-center">
      <Icon className="absolute top-8 left-8 w-16 h-16 text-blush/40 animate-float-slow" />
      <Icon className="absolute bottom-6 right-10 w-12 h-12 text-gold/40 animate-float-medium" />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-3"
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display text-4xl md:text-6xl font-semibold text-ink max-w-3xl mx-auto"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-ink/70 max-w-xl mx-auto text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </section>
  );
}
