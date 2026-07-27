import { Link } from "react-router-dom";
import { site } from "../data/site";
import { Leaf, Butterfly } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream pt-16 pb-8 mt-24">
      <Butterfly className="absolute -top-4 right-8 w-24 h-24 text-blush/20 animate-float-slow" />
      <Leaf className="absolute bottom-4 left-6 w-16 h-16 text-gold/20 animate-float-medium" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Leaf className="w-7 h-7 text-blush" />
            <span className="font-display text-lg font-semibold">Skinfuels</span>
          </div>
          <p className="text-cream/70 text-sm leading-relaxed">
            {site.subtagline}
          </p>
        </div>

        <div>
          <h4 className="font-display text-base mb-3 text-gold-light">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/75">
            {site.nav.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-blush transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-3 text-gold-light">Get in Touch</h4>
          <ul className="space-y-2 text-sm text-cream/75">
            <li>{site.email}</li>
            <li>{site.phone}</li>
            <li>{site.address}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-3 text-gold-light">Follow Along</h4>
          <div className="flex gap-3 text-sm">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-cream/25 px-4 py-2 hover:bg-blush hover:text-ink hover:border-blush transition-colors">
              Instagram
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer" className="rounded-full border border-cream/25 px-4 py-2 hover:bg-blush hover:text-ink hover:border-blush transition-colors">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 mt-10 pt-6 border-t border-cream/15 text-xs text-cream/50 flex flex-col md:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Skinfuels by Harshita. Made with plants & good vibes.</span>
        <span>100% organic · vegan · chemical-free</span>
      </div>
    </footer>
  );
}
