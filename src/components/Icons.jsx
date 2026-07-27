export function Leaf({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M32 4C14 12 8 28 14 44c4 10 14 16 24 16-2-14 2-28 12-38 6-6 10-14 10-18-16 2-24 0-28 0z"
        fill="currentColor"
      />
      <path d="M32 8C22 22 20 36 26 58" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function Droplet({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M32 4C22 20 12 32 12 44a20 20 0 0040 0c0-12-10-24-20-40z"
        fill="currentColor"
      />
      <ellipse cx="24" cy="40" rx="4" ry="6" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

export function Butterfly({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M32 20c-4-10-16-16-22-10-6 6 0 20 22 22 22-2 28-16 22-22-6-6-18 0-22 10z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M32 24c-3 8-12 14-18 10-6-4-2-16 18-12 20-4 24 8 18 12-6 4-15-2-18-10z"
        fill="currentColor"
        opacity="0.65"
      />
      <rect x="30.5" y="14" width="3" height="34" rx="1.5" fill="currentColor" />
    </svg>
  );
}

export function StarIcon({ className = "", filled = true, ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <path
        d="M12 2.5l2.9 6.3 6.9.7-5.2 4.7 1.5 6.8-6.1-3.6-6.1 3.6 1.5-6.8-5.2-4.7 6.9-.7z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cloud({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M20 42a10 10 0 01-2-19.8A13 13 0 0144 24a10.5 10.5 0 01-2 18H20z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Moon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M42 8a24 24 0 100 48 20 20 0 01-8-38 20 20 0 018-10z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Flower({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <g fill="currentColor">
        <circle cx="32" cy="20" r="9" />
        <circle cx="32" cy="44" r="9" />
        <circle cx="20" cy="32" r="9" />
        <circle cx="44" cy="32" r="9" />
      </g>
      <circle cx="32" cy="32" r="7" fill="rgba(255,255,255,0.55)" />
    </svg>
  );
}

export function Jar({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <rect x="16" y="10" width="32" height="8" rx="3" fill="currentColor" />
      <path d="M20 20h24l-3 34a5 5 0 01-5 4H28a5 5 0 01-5-4l-3-34z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export function Sprout({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path d="M32 58V30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 34C32 20 20 16 10 16c0 14 10 20 22 18z" fill="currentColor" />
      <path d="M32 28c0-12 10-18 22-18 0 13-9 20-22 20z" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

export function Sparkle({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M32 4c1 12 4 20 8 24 4 4 12 7 24 8-12 1-20 4-24 8-4 4-7 12-8 24-1-12-4-20-8-24-4-4-12-7-24-8 12-1 20-4 24-8 4-4 7-12 8-24z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Sunrise({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <circle cx="32" cy="38" r="12" fill="currentColor" />
      <path d="M8 50h48" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
        <path d="M32 6v8" />
        <path d="M12 16l6 6" />
        <path d="M52 16l-6 6" />
      </g>
    </svg>
  );
}

export function Flame({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <path
        d="M32 4c6 10-4 14-4 22a8 8 0 0016 0c0-4-2-6-2-6 4 4 6 10 6 16a18 18 0 11-36 0c0-14 12-20 20-32z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Citrus({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <circle cx="32" cy="32" r="26" fill="currentColor" />
      <g stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M32 10v44" />
        <path d="M14 18l24 28" />
        <path d="M50 18L26 46" />
      </g>
    </svg>
  );
}

export function Coconut({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} {...props}>
      <circle cx="32" cy="34" r="24" fill="currentColor" />
      <circle cx="24" cy="28" r="3.5" fill="rgba(255,255,255,0.5)" />
      <circle cx="36" cy="26" r="3.5" fill="rgba(255,255,255,0.5)" />
      <circle cx="32" cy="36" r="3.5" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

export function Check({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const ICONS = {
  leaf: Leaf,
  droplet: Droplet,
  butterfly: Butterfly,
  cloud: Cloud,
  moon: Moon,
  flower: Flower,
  jar: Jar,
  sprout: Sprout,
  sparkle: Sparkle,
  sunrise: Sunrise,
  flame: Flame,
  citrus: Citrus,
  coconut: Coconut,
};

export function Icon({ name, className = "", ...props }) {
  const Component = ICONS[name] ?? Sparkle;
  return <Component className={className} {...props} />;
}
