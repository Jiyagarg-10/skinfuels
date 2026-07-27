export const testimonials = [
  {
    id: 1,
    name: "Ananya R.",
    initials: "AR",
    gradient: "from-blush to-gold-light",
    rating: 5,
    quote:
      "My skin has never looked this bouncy. The Dew Drop Serum is basically my whole personality now.",
    flip: "3 weeks of Dew Drop Serum: dullness gone, glow arrived.",
  },
  {
    id: 2,
    name: "Meher K.",
    initials: "MK",
    gradient: "from-gold-light to-sage/60",
    rating: 5,
    quote:
      "Finally a brand that tells me exactly what's in the bottle. No mystery chemicals, just results.",
    flip: "Before: patchy & dry. After: 6 weeks of Cloud Nine Moisturizer = pillow-soft skin.",
  },
  {
    id: 3,
    name: "Priya S.",
    initials: "PS",
    gradient: "from-blush-light to-blush-dark",
    rating: 5,
    quote:
      "The hair oil smells like a spa and my hairfall has genuinely slowed down. Repurchasing forever.",
    flip: "2 bottles of Liquid Gold Hair Oil later: 70% less shedding (she counted).",
  },
  {
    id: 4,
    name: "Diya T.",
    initials: "DT",
    gradient: "from-gold to-blush-light",
    rating: 4,
    quote:
      "Harshita actually took the time to understand my skin at the consultation. Felt like talking to a friend.",
    flip: "One consultation → a full routine that finally makes sense for combination skin.",
  },
  {
    id: 5,
    name: "Rhea M.",
    initials: "RM",
    gradient: "from-sage/60 to-cream",
    rating: 5,
    quote:
      "Bloom Botanical EDP gets me compliments every single time. Doesn't feel synthetic at all.",
    flip: "Now it's the one perfume that lives permanently in my bag.",
  },
  {
    id: 6,
    name: "Sana W.",
    initials: "SW",
    gradient: "from-blush to-sage/50",
    rating: 5,
    quote:
      "My cystic acne calmed down within 2 weeks of the SOS Spot-Fix Gel. Gentle but it WORKS.",
    flip: "Week 1: skeptical. Week 2: converted. Week 4: recommending to everyone.",
  },
];

export const ingredientsGood = [
  { icon: "leaf", name: "Aloe Vera", desc: "Calms, cools & hydrates every skin type" },
  { icon: "coconut", name: "Cold-Pressed Coconut Oil", desc: "Deep nourishment, root to tip" },
  { icon: "jar", name: "Raw Honey", desc: "Natural antibacterial + glow booster" },
  { icon: "flower", name: "Damask Rose", desc: "Soothes, tones & smells like a dream" },
  { icon: "droplet", name: "Jojoba Oil", desc: "Mimics skin's natural oils, never clogs" },
  { icon: "jar", name: "Shea Butter", desc: "Rich, whipped moisture that melts in" },
  { icon: "citrus", name: "Vitamin C", desc: "Brightens & fades dullness naturally" },
  { icon: "sprout", name: "Centella Asiatica", desc: "Repairs & calms irritated skin" },
];

export const ingredientsBad = [
  { name: "Parabens", desc: "Synthetic preservatives linked to hormone disruption" },
  { name: "Sulfates (SLS/SLES)", desc: "Harsh detergents that strip natural oils" },
  { name: "Synthetic Fragrance", desc: "Undisclosed chemical scent blends" },
  { name: "Mineral Oil", desc: "Petroleum byproduct that can clog pores" },
  { name: "Formaldehyde Releasers", desc: "Preservatives linked to irritation" },
  { name: "Animal-Derived Ingredients", desc: "We're 100% cruelty-free & vegan" },
  { name: "Phthalates", desc: "Plasticizers used to make scents last longer" },
  { name: "Artificial Dyes", desc: "Synthetic colorants with no skin benefit" },
];

export const credentials = [
  {
    title: "Certified Aesthetician",
    detail: "7+ years formally trained in skin & holistic beauty therapy",
  },
  {
    title: "Formulation Studies",
    detail: "Specialized training in natural & organic cosmetic formulation",
  },
  {
    title: "1-on-1 Consultations",
    detail: "500+ personalized skin consultations and counting",
  },
  {
    title: "Exhibition Regular",
    detail: "Pop-up appearances at wellness & lifestyle exhibitions across the city",
  },
];

// Quiz: category -> concern -> vibe -> recommendation
export const quizSteps = {
  categories: [
    { id: "skincare", label: "Skincare", icon: "leaf" },
    { id: "haircare", label: "Haircare", icon: "sprout" },
    { id: "fragrance", label: "Fragrance", icon: "butterfly" },
  ],
  concernsByCategory: {
    skincare: [
      { id: "dryness", label: "Dryness", icon: "droplet" },
      { id: "acne", label: "Acne & Breakouts", icon: "sprout" },
      { id: "dullness", label: "Dullness", icon: "sparkle" },
      { id: "aging", label: "Fine Lines", icon: "flower" },
    ],
    haircare: [
      { id: "hairfall", label: "Hair Fall", icon: "sprout" },
      { id: "frizz", label: "Frizz & Dryness", icon: "butterfly" },
    ],
    fragrance: [
      { id: "mood", label: "Everyday Signature Scent", icon: "sparkle" },
    ],
  },
  vibes: [
    { id: "morning", label: "Fresh Morning Glow", icon: "sunrise" },
    { id: "cozy", label: "Cozy Self-Care Night", icon: "flame" },
    { id: "bold", label: "Bold & Ready-for-Anything", icon: "sparkle" },
  ],
};
