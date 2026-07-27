import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Leaf, Droplet, Butterfly } from "./Icons";

const ICONS = [Leaf, Droplet, Butterfly, Leaf, Droplet];

const PARTICLES = [
  { Icon: 0, top: "12%", left: "8%", size: 40, color: "text-blush", depth: 30, anim: "animate-float-slow" },
  { Icon: 1, top: "22%", left: "85%", size: 30, color: "text-gold", depth: 50, anim: "animate-float-medium" },
  { Icon: 2, top: "68%", left: "12%", size: 46, color: "text-blush-dark", depth: 20, anim: "animate-float-fast" },
  { Icon: 3, top: "78%", left: "80%", size: 34, color: "text-sage", depth: 40, anim: "animate-float-slow" },
  { Icon: 4, top: "45%", left: "92%", size: 24, color: "text-gold-light", depth: 60, anim: "animate-float-medium" },
  { Icon: 1, top: "88%", left: "45%", size: 28, color: "text-blush", depth: 35, anim: "animate-float-fast" },
  { Icon: 0, top: "8%", left: "48%", size: 26, color: "text-sage", depth: 45, anim: "animate-float-medium" },
];

function Particle({ Icon, top, left, size, color, depth, anim, mx, my }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);

  return (
    <motion.div
      className={`pointer-events-none absolute ${color} ${anim} opacity-70`}
      style={{ top, left, x, y }}
    >
      <Icon style={{ width: size, height: size }} />
    </motion.div>
  );
}

export default function FloatingParticles() {
  const containerRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 20 });
  const my = useSpring(rawY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    function handleMove(e) {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rawX.set(nx);
      rawY.set(ny);
    }
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [rawX, rawY]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <Particle key={i} {...p} Icon={ICONS[p.Icon]} mx={mx} my={my} />
      ))}
    </div>
  );
}
