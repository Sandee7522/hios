"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { getUserRole } from "@/app/dashboard/utils/auth";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userRole] = useState(() => getUserRole());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setMenuOpen(false), 0);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Categories", href: "/categories" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="relative z-50 w-full">
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-[rgba(6,13,41,0.65)] backdrop-blur-[16px]" : "bg-transparent"}`}>
        <div className="mx-auto max-w-[1680px] px-5 md:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="VELHU home">
              <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-full border border-white/20 bg-white shadow-[0_8px_24px_rgba(2,6,23,.24)] md:h-18 md:w-18">
                <img
                  src="/velhu-logo.avif"
                  alt="VELHU Logo"
                  width={62}
                  height={62}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full scale-[0.9] rounded-full object-cover"
                />
              </span>
            </Link>
            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className={`text-sm font-semibold transition-colors duration-250 hover:text-white ${pathname === link.href || (link.href !== "/" && pathname?.startsWith(`${link.href}/`)) ? "text-white" : "text-slate-200/75"}`}>
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="hidden items-center gap-2 lg:flex">
              {userRole && <Link href="/dashboard" className="btn-glass px-5">Go to Dashboard</Link>}
              {!userRole && <Link href="/login?redirect=%2Fdashboard" className="btn-glass px-5">Go to Dashboard</Link>}
              <Link href={userRole ? "/dashboard/courses" : "/login?redirect=%2Fdashboard%2Fcourses"} className="btn-primary px-5">{userRole ? "Explore Courses" : "Enroll Now"}</Link>
            </div>
            <button type="button" className="glass-pill grid h-11 w-11 place-items-center text-white lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="glass-card mx-4 mb-4 max-h-[calc(100vh-6rem)] overflow-y-auto p-3 lg:hidden" data-lenis-prevent="true">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className={`block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-white/[0.08] ${pathname === link.href || (link.href !== "/" && pathname?.startsWith(`${link.href}/`)) ? "bg-white/[0.10] text-white" : "text-slate-100"}`}>
                {link.name}
              </Link>
            ))}
            <Link href={userRole ? "/dashboard" : "/login?redirect=%2Fdashboard"} className="btn-glass mt-2 w-full">Go to Dashboard</Link>
            <Link href={userRole ? "/dashboard/courses" : "/login?redirect=%2Fdashboard%2Fcourses"} onClick={() => setMenuOpen(false)} className="btn-primary mt-2 w-full">{userRole ? "Explore Courses" : "Enroll Now"}</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
