"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-lg px-5 text-center"
      >
        <span className="mx-auto mb-5 grid h-32 w-32 place-items-center rounded-full border border-white/30 bg-white/95 shadow-[0_12px_32px_rgba(2,6,23,.35)]">
          <img
            src="/velhu-logo.avif"
            alt="VELHU Logo"
            width={112}
            height={112}
            loading="eager"
            decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/velhu-logo.avif"; }}
            className="h-28 w-28 object-contain"
          />
        </span>
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-7xl md:text-8xl font-bold mb-6 bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          404
        </motion.h1>

        <p className="text-xl text-slate-400 mb-8">
          Page you are looking for does not exist.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.back()}
            className="btn-glass"
          >
            Go Back
          </button>

          <button
            onClick={() => router.push("/")}
            className="btn-accent"
          >
            Go Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
