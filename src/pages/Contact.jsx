import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import { site, waLink } from "../data/site";
import { Flower } from "../components/Icons";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Talk Glow"
        subtitle="Questions about a product, or ready for a personal skin consultation? We're all ears."
        icon="droplet"
      />

      <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 grid lg:grid-cols-5 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3"
        >
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-6">
            Send Us a Message
          </h2>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl bg-blush-light/60 border border-blush p-8 text-center"
            >
              <Flower className="w-10 h-10 mb-3 mx-auto text-blush-dark" />
              <p className="font-display text-xl font-semibold text-ink mb-2">
                Thank you, {form.name.split(" ")[0] || "friend"}!
              </p>
              <p className="text-ink/70 text-sm">
                We've got your message and will get back to you within 24 hours.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
                    Name
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-blush-light bg-white/70 px-4 py-3 outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-blush-light bg-white/70 px-4 py-3 outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
                    Phone
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-blush-light bg-white/70 px-4 py-3 outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
                    I'm Interested In
                  </label>
                  <select
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-blush-light bg-white/70 px-4 py-3 outline-none focus:border-gold transition-colors"
                  >
                    <option value="">Select one</option>
                    <option>Product Question</option>
                    <option>Skin Consultation</option>
                    <option>Wholesale / Collab</option>
                    <option>Something Else</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-blush-light bg-white/70 px-4 py-3 outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-gold px-8 py-3.5 font-semibold text-cream hover:scale-105 hover:animate-glow-pulse transition-transform"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="rounded-3xl bg-ink text-cream p-8">
            <h3 className="font-display text-xl font-semibold mb-3">
              Book a Free Consultation
            </h3>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              Chat directly with {site.founder} over WhatsApp about your skin, hair
              or scent goals — no obligation, just good advice.
            </p>
            <a
              href={waLink("Hi Harshita! I'd love to book a skin consultation.")}
              target="_blank"
              rel="noreferrer"
              className="block text-center rounded-full bg-gold px-6 py-3 font-semibold text-cream hover:scale-105 hover:animate-glow-pulse transition-transform"
            >
              Message on WhatsApp
            </a>
          </div>

          <div className="rounded-3xl bg-white/70 p-8 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-ink/50 mb-1">Email</p>
              <a href={`mailto:${site.email}`} className="text-ink hover:text-blush-dark transition-colors">
                {site.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-ink/50 mb-1">Phone</p>
              <a href={`tel:${site.phone}`} className="text-ink hover:text-blush-dark transition-colors">
                {site.phone}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-ink/50 mb-1">Studio</p>
              <p className="text-ink">{site.address}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <a href={site.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-blush-light px-4 py-2 text-sm hover:bg-blush hover:border-blush transition-colors">
                Instagram
              </a>
              <a href={site.facebook} target="_blank" rel="noreferrer" className="rounded-full border border-blush-light px-4 py-2 text-sm hover:bg-blush hover:border-blush transition-colors">
                Facebook
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-blush-light/50 p-8">
            <h3 className="font-display text-lg font-semibold text-ink mb-4">
              Catch Us In Person
            </h3>
            <ul className="space-y-3">
              {site.upcomingEvents.map((ev) => (
                <li key={ev.name} className="text-sm">
                  <span className="font-semibold text-ink block">{ev.name}</span>
                  <span className="text-ink/60">{ev.date} · {ev.location}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
