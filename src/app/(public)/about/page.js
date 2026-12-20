import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import MentorsSection from "@/components/landing/MentorsSection";
import ScrollReveal from "@/components/common/ScrollReveal";

export const metadata = {
  title: "About VELHU | Learn. Build. Grow.",
  description: "Learn about VELHU's mentor-led, practical approach to career-ready online and blended education.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About VELHU",
    description: "Discover VELHU's mission, vision, outcomes, and expert mentors.",
    url: "/about",
    siteName: "VELHU",
    type: "website",
    images: ["/velhu-logo.avif"],
  },
};

export default function AboutPage() {
  const highlights = [
    "Structured curriculum",
    "Live mentor support",
    "Hands-on projects",
    "Verified certificates",
  ];

  return (
    <div className="velhu-shell text-foreground">
      <Navbar />
      <main>
        <section className="section-shell pt-32 md:pt-36">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <ScrollReveal className="glass-card relative overflow-hidden px-6 py-14 md:px-12 md:py-16">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-400/20 blur-[80px]" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-100/70">Home / About</p>
                <h1 className="mt-5 max-w-3xl text-5xl font-black tracking-[-0.055em] text-white md:text-7xl">About VELHU</h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/75">
                  Practical, mentor-led learning designed to help ambitious learners build real career-ready skills.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <ScrollReveal>
                <span className="section-index">Our Mission</span>
                <h2 className="mt-4 text-3xl font-black text-white md:text-5xl">Learning designed for real progress.</h2>
                <p className="mt-6 leading-8 text-slate-200/78">
                  VELHU helps learners build practical, career-ready skills through focused courses, supportive mentoring, and real-world projects.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.08}>
                <span className="section-index">Our Vision</span>
                <h2 className="mt-4 text-3xl font-black text-white md:text-5xl">Guidance at every step.</h2>
                <p className="mt-6 leading-8 text-slate-200/78">
                  We aim to make structured learning accessible, clear, and connected to measurable outcomes in education and work.
                </p>
              </ScrollReveal>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item, index) => (
                <ScrollReveal key={item} delay={index * 0.06}>
                  <div className="glass-card flex h-full items-center gap-3 p-5">
                    <CheckCircle2 className="shrink-0 text-blue-200" size={20} />
                    <span className="font-semibold text-slate-100">{item}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="glass-card mt-12 grid grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
              {[["10,000+", "Active Learners"], ["100+", "Courses Offered"], ["50+", "Expert Mentors"], ["95%", "Success Rate"]].map(([value, label]) => (
                <div key={label} className="px-4 py-8 text-center">
                  <div className="text-3xl font-black text-white md:text-5xl">{value}</div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200/65">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <MentorsSection />
        <section className="px-5 pb-24 pt-10 md:px-8">
          <div className="glass-card mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center md:px-10">
            <div>
              <h2 className="text-3xl font-black text-white md:text-5xl">Start building your future.</h2>
              <p className="mt-3 text-slate-200/75">Explore the VELHU learning paths or speak with our team.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/courses" className="btn-primary">View Courses <ArrowRight size={18} /></Link>
              <Link href="/contact" className="btn-glass">Contact VELHU</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
