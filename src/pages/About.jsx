import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import CtaBanner from "../components/CtaBanner";
import { ingredientsGood, ingredientsBad, credentials } from "../data/content";
import { Icon, Check, Sparkle } from "../components/Icons";

export default function About() {
  const [checked, setChecked] = useState([]);

  function toggle(name) {
    setChecked((c) =>
      c.includes(name) ? c.filter((n) => n !== name) : [...c, name]
    );
  }

  const allChecked = checked.length === ingredientsBad.length;

  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Meet the Bestie Behind the Bottles"
        subtitle="Harshita started Skinfuels with one belief: your skin deserves ingredients it can actually pronounce."
        icon="butterfly"
      />

      {/* Brand story */}
      <section className="max-w-4xl mx-auto px-5 md:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="prose-none text-center"
        >
          <p className="text-lg text-ink/75 leading-relaxed">
            Skinfuels by Harshita was born in a kitchen, not a lab — the way all good
            beauty stories should start. After years as a certified aesthetician
            watching clients react to harsh, chemical-laden products, Harshita began
            hand-blending botanical remedies using the same organic ingredients she
            grew up with. What started as gifts for friends is now a full skincare,
            haircare and fragrance line — still handcrafted in small batches, still
            100% organic, vegan and chemical-free, still made with a whole lot of love.
          </p>
        </motion.div>
      </section>

      {/* Credentials */}
      <section className="bg-blush-light/40 py-16 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-center uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-10">
            Credentials & Promise
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl bg-white/70 p-6 shadow-sm text-center"
              >
                <h3 className="font-display font-semibold text-ink mb-2">{c.title}</h3>
                <p className="text-sm text-ink/60">{c.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Good ingredients */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-16">
        <p className="text-center uppercase tracking-[0.3em] text-xs font-semibold text-blush-dark mb-3">
          What's Inside
        </p>
        <h2 className="text-center font-display text-3xl md:text-4xl font-semibold text-ink mb-12">
          Ingredients We Adore
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {ingredientsGood.map((ing, i) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06, type: "spring" }}
              whileHover={{ y: -6, rotate: [0, -3, 3, 0] }}
              className="rounded-2xl bg-white/70 p-5 text-center shadow-sm"
            >
              <Icon name={ing.icon} className="w-9 h-9 mb-2 mx-auto text-blush-dark" />
              <h3 className="font-semibold text-sm text-ink">{ing.name}</h3>
              <p className="text-xs text-ink/60 mt-1">{ing.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What's NOT in our products - interactive checklist */}
      <section className="bg-ink text-cream py-16 px-5 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-xs font-semibold text-blush mb-3">
            The Promise
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-3">
            What's NOT in Our Products
          </h2>
          <p className="text-cream/60 mb-10">
            Tap each one to cross it off — we already have.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 text-left">
            {ingredientsBad.map((item, i) => {
              const isChecked = checked.includes(item.name);
              return (
                <motion.button
                  key={item.name}
                  onClick={() => toggle(item.name)}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className={`rounded-2xl p-5 border transition-colors flex items-start gap-3 ${
                    isChecked
                      ? "bg-blush/15 border-blush"
                      : "bg-cream/5 border-cream/15 hover:border-blush/60"
                  }`}
                >
                  <span
                    className={`mt-0.5 w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isChecked
                        ? "bg-blush border-blush text-ink"
                        : "border-cream/30 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <span
                      className={`font-semibold block ${
                        isChecked ? "line-through text-cream/50" : "text-cream"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="text-sm text-cream/50">{item.desc}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>

          {allChecked && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 font-display text-xl text-gold-light flex items-center justify-center gap-2"
            >
              <Sparkle className="w-5 h-5" />
              You've now met every ingredient we'll never use. Clean beauty, confirmed.
            </motion.p>
          )}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
