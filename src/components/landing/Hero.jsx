"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import CourseImage from "./CourseImage";

const stats = [
  ["10,000+", "Active Learners"],
  ["100+", "Courses Offered"],
  ["50+", "Expert Mentors"],
  ["95%", "Success Rate"],
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36">
      <div className="absolute left-[72%] top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[90px]" />
      <div className="relative mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="glass-pill px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-blue-100">ONLINE &amp; LIVE LEARNING PLATFORM</span>
              <span className="font-mono text-xs text-blue-100/60">01</span>
            </div>
            <h1 className="max-w-[760px] text-[clamp(3rem,6vw,5.8rem)] font-black leading-[0.94] tracking-[-0.065em] text-white">
              Master Skills That Accelerate Your Career
            </h1>
            <div className="mt-7 flex max-w-[620px] items-stretch overflow-hidden rounded-full border border-white/20 bg-white/[0.08] backdrop-blur-xl">
              <div className="flex-1 px-5 py-3 text-sm font-bold text-white md:px-6">Learn. Build. Grow.</div>
              <div className="border-l border-white/15 px-5 py-3 font-mono text-xs font-bold tracking-[0.12em] text-blue-100/70">VELHU</div>
            </div>
            <p className="mt-6 max-w-[650px] text-lg leading-8 text-[rgba(226,232,240,0.80)]">
              Build career-ready skills through structured courses, expert mentor guidance, and practical projects you can showcase.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#programs" className="btn-primary">Explore Courses <ArrowRight size={18} /></Link>
              <Link href="/login?redirect=%2Fdashboard" className="btn-glass">Go to Dashboard</Link>
              <a href="tel:+918368427931" className="btn-glass">Call Now</a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-200/75">
              <span className="flex items-center gap-2"><MapPin size={15} />Noida, Delhi NCR</span>
              <a className="flex items-center gap-2 hover:text-white" href="tel:+918368427931"><Phone size={15} />+91 83684 27931</a>
              <a className="flex items-center gap-2 hover:text-white" href="mailto:velhusupport@gmail.com"><Mail size={15} />velhusupport@gmail.com</a>
            </div>
          </div>

          <div className="relative mx-auto h-[520px] w-full max-w-[560px]" aria-label="VELHU project showcase previews">
            <CourseImage
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85"
              alt="VELHU learners collaborating on practical projects in a modern classroom"
              eager
              fallbackLabel="VELHU collaborative learning"
              className="absolute left-0 top-4 h-[390px] w-[58%] object-cover border border-white/20 [clip-path:polygon(28%_0,72%_0,100%_50%,72%_100%,28%_100%,0_50%)]"
            />
            <CourseImage
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85"
              alt="VELHU student learning new skills on a laptop"
              eager
              fallbackLabel="VELHU digital classroom"
              className="absolute bottom-0 right-0 h-[300px] w-[50%] object-cover border border-white/20 [clip-path:polygon(28%_0,72%_0,100%_50%,72%_100%,28%_100%,0_50%)]"
            />
            <div className="glass-pill absolute right-1 top-16 px-5 py-3 text-center shadow-[0_12px_35px_rgba(2,6,23,.35)]">
              <span className="block text-lg font-black text-white">95%</span>
              <span className="font-mono text-[9px] tracking-[0.18em] text-blue-100/70">COMPLETION</span>
            </div>
          </div>
        </div>

        <div className="glass-card mt-10 grid grid-cols-2 divide-x divide-white/10 md:grid-cols-4" id="work">
          {stats.map(([value, label]) => (
            <div key={label} className="px-4 py-6 text-center md:px-6">
              <div className="text-2xl font-black text-white md:text-3xl">{value}</div>
              <div className="mt-1 text-xs font-semibold text-slate-200/65">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
