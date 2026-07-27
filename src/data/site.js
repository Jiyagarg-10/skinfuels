export const site = {
  name: "Skinfuels by Harshita",
  shortName: "Skinfuels",
  tagline: "Helping You Glow From Inside Out",
  subtagline: "Organic. Vegan. Chemical-free. Made with love (and a lot of aloe).",
  founder: "Harshita",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@skinfuelsbyharshita.com",
  address: "Studio by appointment · Delhi NCR, India",
  instagram: "https://instagram.com/skinfuelsbyharshita",
  facebook: "https://facebook.com/skinfuelsbyharshita",
  pinterest: "https://pinterest.com/skinfuelsbyharshita",
  nav: [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "About & Ingredients", path: "/about" },
    { label: "Client Diaries", path: "/reviews" },
    { label: "Contact", path: "/contact" },
  ],
  stats: [
    { label: "Happy Glow-Getters", value: 3200, suffix: "+" },
    { label: "Products Sold", value: 18500, suffix: "+" },
    { label: "Years of Experience", value: 9, suffix: "" },
    { label: "Ingredients We'd Never Touch", value: 40, suffix: "+" },
  ],
  upcomingEvents: [
    { name: "Delhi Organic Living Expo", date: "Aug 14–16, 2026", location: "Pragati Maidan, New Delhi" },
    { name: "The Wellness Bazaar", date: "Sep 6, 2026", location: "DLF CyberHub, Gurugram" },
    { name: "Glow Market Pop-Up", date: "Oct 2, 2026", location: "Select Citywalk, New Delhi" },
  ],
};

export function waLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}
