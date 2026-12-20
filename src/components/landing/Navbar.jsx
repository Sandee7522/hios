"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { getUserRole } from "@/app/dashboard/utils/auth";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    setUserRole(getUserRole());
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Courses", href: "#programs" },
    { name: "Categories", href: "#categories" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative z-50 w-full">
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-[rgba(6,13,41,0.65)] backdrop-blur-[16px]" : "bg-transparent"}`}>
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <Link href="/" className="flex items-center gap-3" aria-label="VELHU home">
              <span className="grid h-10 w-10 place-items-center border border-white/20 bg-white/[0.08] text-sm font-black text-white [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]">V</span>
              <span className="text-xl font-black tracking-[-0.04em] text-white">VELHU</span>
            </Link>
            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-sm font-semibold text-slate-200/75 transition-colors duration-250 hover:text-white">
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
          <div className="glass-card mx-4 mb-4 p-3 lg:hidden">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-100 hover:bg-white/[0.08]">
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
