"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import Footer from "@/components/landing/Footer";

export default function GlobalCallChrome() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");

  if (isDashboard) return null;

  return (
    <>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-[70] flex h-12 items-center justify-center border-t border-white/14 bg-[rgba(6,13,41,0.85)] px-4 backdrop-blur-[14px]">
        <a
          href="tel:+918368427931"
          className="btn-glass h-9 min-h-9 px-5 py-1.5 text-sm"
          aria-label="Call VELHU at +91 83684 27931"
        >
          <Phone size={15} />
          <span>Call Now</span>
          <span className="hidden text-blue-100 sm:inline">+91 83684 27931</span>
        </a>
      </div>
    </>
  );
}
