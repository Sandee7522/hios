"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

export default function TiltCard3D({ children, className = "", tilt = 6 }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 24 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (event) => {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768) return;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateY.set((x - 0.5) * tilt * 2);
    rotateX.set((0.5 - y) * tilt * 2);
    setGlare({ x: x * 100, y: y * 100, opacity: 0.16 });
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlare((current) => ({ ...current, opacity: 0 }));
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: "preserve-3d", willChange: "transform" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,.42), transparent 38%)`,
          transition: "opacity 180ms ease",
        }}
      />
    </motion.div>
  );
}
