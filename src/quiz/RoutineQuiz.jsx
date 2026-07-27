import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { quizSteps } from "../data/content";
import { products } from "../data/products";
import { Icon } from "../components/Icons";

const vibeFlavor = {
  morning: "for a fresh, dewy start to your day",
  cozy: "for a slow, indulgent self-care ritual",
  bold: "to keep you glowing through anything today throws at you",
};

const STEP_LABELS = ["Focus", "Concern", "Vibe", "Result"];

export default function RoutineQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ category: null, concern: null, vibe: null });

  const concernOptions = answers.category
    ? quizSteps.concernsByCategory[answers.category]
    : [];

  const recommendation = useMemo(() => {
    if (!answers.category || !answers.concern) return null;
    const matches = products.filter(
      (p) => p.category === answers.category && p.concerns.includes(answers.concern)
    );
    if (matches.length === 0) return null;
    return matches.find((p) => p.bestseller) ?? matches[0];
  }, [answers.category, answers.concern]);

  function choose(field, value) {
    const next = { ...answers, [field]: value };
    setAnswers(next);
    setStep((s) => s + 1);
  }

  function restart() {
    setAnswers({ category: null, concern: null, vibe: null });
    setStep(0);
  }

  return (
    <div className="relative rounded-[2.5rem] bg-white/60 border border-blush-light shadow-sm px-6 py-10 md:px-12 md:py-14 max-w-3xl mx-auto">
      <div className="flex items-center justify-center gap-3 mb-10">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                i <= step ? "bg-gold text-cream" : "bg-blush-light text-ink/50"
              }`}
            >
              {i + 1}
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div
                className={`w-8 md:w-14 h-0.5 rounded-full transition-colors ${
                  i < step ? "bg-gold" : "bg-blush-light"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="cat"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-center text-ink mb-8">
              What are we glowing-up today?
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {quizSteps.categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => choose("category", c.id)}
                  className="rounded-2xl bg-blush-light/60 hover:bg-blush hover:scale-105 transition-all p-6 text-center border border-transparent hover:border-gold"
                >
                  <Icon name={c.icon} className="w-9 h-9 mb-2 mx-auto text-blush-dark" />
                  <div className="font-semibold text-ink">{c.label}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="concern"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-center text-ink mb-8">
              What's the main thing on your mind?
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {concernOptions.map((c) => (
                <button
                  key={c.id}
                  onClick={() => choose("concern", c.id)}
                  className="rounded-2xl bg-blush-light/60 hover:bg-blush hover:scale-105 transition-all p-5 text-center border border-transparent hover:border-gold"
                >
                  <Icon name={c.icon} className="w-8 h-8 mb-2 mx-auto text-blush-dark" />
                  <div className="font-semibold text-ink">{c.label}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(0)}
              className="mt-6 text-sm text-ink/50 hover:text-blush-dark block mx-auto"
            >
              ← back
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="vibe"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-center text-ink mb-8">
              Pick your energy today
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {quizSteps.vibes.map((v) => (
                <button
                  key={v.id}
                  onClick={() => choose("vibe", v.id)}
                  className="rounded-2xl bg-blush-light/60 hover:bg-blush hover:scale-105 transition-all p-6 text-center border border-transparent hover:border-gold"
                >
                  <Icon name={v.icon} className="w-9 h-9 mb-2 mx-auto text-blush-dark" />
                  <div className="font-semibold text-ink">{v.label}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="mt-6 text-sm text-ink/50 hover:text-blush-dark block mx-auto"
            >
              ← back
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, type: "spring" }}
            className="text-center"
          >
            {recommendation ? (
              <>
                <p className="uppercase tracking-widest text-xs font-semibold text-blush-dark mb-2">
                  Your match
                </p>
                <Icon name={recommendation.icon} className="w-16 h-16 mb-4 mx-auto text-gold" />
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink">
                  {recommendation.name}
                </h3>
                <p className="text-ink/70 mt-2 max-w-md mx-auto">
                  Perfect {vibeFlavor[answers.vibe] ?? "for you"} — {recommendation.tagline.toLowerCase()}.
                </p>
                <p className="mt-3 font-semibold text-gold text-lg">₹{recommendation.price}</p>
                <div className="mt-8 flex flex-wrap gap-4 justify-center">
                  <Link
                    to="/shop"
                    className="rounded-full bg-ink px-7 py-3 font-semibold text-cream hover:scale-105 transition-transform"
                  >
                    Shop Now
                  </Link>
                  <Link
                    to="/contact"
                    className="rounded-full border-2 border-gold px-7 py-3 font-semibold text-ink hover:bg-gold hover:text-cream transition-colors"
                  >
                    Book a Consultation
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-ink/70">
                Hmm, we don't have an exact match yet — but our full range on the Shop page has you covered!
              </p>
            )}
            <button
              onClick={restart}
              className="mt-6 text-sm text-ink/50 hover:text-blush-dark"
            >
              ↺ Retake the quiz
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
