"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "framer-motion";

export default function SmoothScrollProvider({ children }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [lenisReady, setLenisReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setLenisReady(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.12,
      easing: (time) => 1 - Math.pow(1 - time, 4),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1,
    });

    let frameId;
    const raf = (time) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };

    const pauseForOverlay = () => {
      const overlayOpen = Boolean(
        document.querySelector('[data-lenis-prevent="true"]') ||
        document.querySelector('[aria-modal="true"]') ||
        document.querySelector('[role="dialog"]')
      );
      if (overlayOpen) lenis.stop();
      else lenis.start();
    };

    const observer = new MutationObserver(pauseForOverlay);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    document.documentElement.setAttribute("data-lenis-ready", "true");
    frameId = window.requestAnimationFrame(raf);
    setLenisReady(true);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
      document.documentElement.removeAttribute("data-lenis-ready");
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-[100] h-[2px] origin-left bg-[linear-gradient(90deg,#22d3ee,#60a5fa,#93c5fd)] shadow-[0_0_10px_rgba(96,165,250,.9)]"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      {lenisReady ? children : children}
    </>
  );
}
