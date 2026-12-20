"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export default function AnimatedCounter({ value, suffix: suffixProp = "", className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const rawValue = String(value);
  const target = Number.parseInt(rawValue.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = suffixProp || (["+", "%"].find((symbol) => rawValue.endsWith(symbol)) || "");

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setCount(target);
      return;
    }

    const start = performance.now();
    const duration = 900;
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, reduceMotion, target]);

  const formatted = target >= 10000 ? count.toLocaleString("en-US") : String(count);

  return <span ref={ref} className={className}>{formatted}{suffix}</span>;
}
