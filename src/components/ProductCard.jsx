import { motion } from "framer-motion";
import { Icon } from "./Icons";

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="card-flip h-80 group"
    >
      <div className="card-flip-inner relative w-full h-full">
        <div
          className={`card-flip-front absolute inset-0 rounded-3xl bg-gradient-to-br ${product.gradient} p-6 flex flex-col justify-between shadow-sm border border-blush-light/60`}
        >
          {product.bestseller && (
            <span className="absolute top-4 right-4 rounded-full bg-ink text-cream text-[11px] font-semibold px-3 py-1">
              Bestseller
            </span>
          )}
          <Icon name={product.icon} className="w-14 h-14 text-gold" />
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">{product.name}</h3>
            <p className="text-ink/70 text-sm mt-1 italic">{product.tagline}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-ink/60">{product.size}</span>
              <span className="font-semibold text-ink">₹{product.price}</span>
            </div>
          </div>
        </div>

        <div className="card-flip-back rounded-3xl bg-ink text-cream p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-light mb-2">
              Key Ingredients
            </h4>
            <ul className="space-y-2">
              {product.keyIngredients.map((ing) => (
                <li key={ing.name} className="text-sm">
                  <span className="font-semibold text-blush-light">{ing.name}</span>
                  <span className="text-cream/70"> — {ing.benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-cream/60">{product.description}</p>
        </div>
      </div>
    </motion.div>
  );
}
