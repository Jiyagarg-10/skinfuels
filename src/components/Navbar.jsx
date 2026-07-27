import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "../data/site";
import { Leaf } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-blush-light">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between h-18 py-3">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <motion.span
            whileHover={{ rotate: 15, scale: 1.15 }}
            className="text-blush-dark"
          >
            <Leaf className="w-8 h-8" />
          </motion.span>
          <span className="font-display text-xl md:text-2xl font-semibold text-ink">
            Skinfuels <span className="text-gold">by Harshita</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {site.nav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative font-medium text-sm tracking-wide transition-colors ${
                  isActive ? "text-blush-dark" : "text-ink/80 hover:text-blush-dark"
                } group`
              }
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gold group-hover:w-full transition-all duration-300" />
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="ml-2 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-cream shadow-sm hover:animate-glow-pulse hover:scale-105 transition-transform"
          >
            Book a Consultation
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen((o) => !o)}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="w-7 h-0.5 bg-ink rounded-full block"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="w-7 h-0.5 bg-ink rounded-full block"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="w-7 h-0.5 bg-ink rounded-full block"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-cream border-t border-blush-light"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {site.nav.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <NavLink
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-lg font-medium border-b border-blush-light/60 ${
                        isActive ? "text-blush-dark" : "text-ink/80"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: site.nav.length * 0.06 }}
              >
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 block rounded-full bg-gold px-5 py-3 text-center font-semibold text-cream"
                >
                  Book a Consultation
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
