"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section id="contact" className="px-5 pb-24 pt-10 md:px-8">
      <div className="glass-card relative mx-auto max-w-[1380px] overflow-hidden px-6 py-16 text-center md:px-12 md:py-20">
        <div className="absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 rounded-full bg-blue-400/20 blur-[80px]" />
        <div className="relative">
          <span className="section-index">06 / Start Learning</span>
          <h2 className="mx-auto mt-4 max-w-4xl text-4xl font-black tracking-[-0.05em] text-white md:text-7xl">Start Your Learning Journey Today</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-200/75">Choose a course, learn with expert mentors, and build skills you can use in the real world.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/login?redirect=%2Fdashboard%2Fcourses" className="btn-primary">Enroll Now <ArrowRight size={18} /></Link>
            <a href="mailto:velhusupport@gmail.com" className="btn-glass">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
