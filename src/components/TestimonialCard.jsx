import { motion } from "framer-motion";
import { StarIcon, Sparkle } from "./Icons";

export default function TestimonialCard({ t, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="card-flip h-72"
    >
      <div className="card-flip-inner relative w-full h-full">
        <div className="card-flip-front absolute inset-0 rounded-3xl bg-white/70 p-6 flex flex-col shadow-sm border border-blush-light/60">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center font-display font-semibold text-ink`}
            >
              {t.initials}
            </div>
            <div>
              <p className="font-semibold text-ink">{t.name}</p>
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4" filled={i < t.rating} />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 text-ink/75 text-sm leading-relaxed flex-1">"{t.quote}"</p>
          <span className="text-xs text-ink/40 mt-2">Hover to flip →</span>
        </div>

        <div className="card-flip-back rounded-3xl bg-gradient-to-br from-blush to-gold-light p-6 flex flex-col items-center justify-center text-center shadow-sm">
          <Sparkle className="w-8 h-8 mb-3 text-ink/70" />
          <p className="font-display text-lg font-semibold text-ink">{t.flip}</p>
        </div>
      </div>
    </motion.div>
  );
}
