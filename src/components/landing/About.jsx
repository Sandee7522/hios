"use client";

import { CheckCircle2 } from "lucide-react";
import CourseImage from "./CourseImage";
import ScrollReveal from "@/components/common/ScrollReveal";

export default function About() {
  const highlights = [
    "Structured curriculum",
    "Live mentor support",
    "Hands-on projects",
    "Verified certificates",
  ];

  return (
    <section id="about" className="section-shell">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal className="relative">
            <CourseImage
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85"
              alt="VELHU mentor leading a collaborative learning session"
              className="glass-card h-[420px] w-full object-cover rounded-[24px]"
              fallbackLabel="VELHU mentor learning session"
            />
            <div className="glass-pill absolute -bottom-5 right-5 px-5 py-4">
              <span className="block text-xl font-black text-white">5+</span>
              <span className="text-xs text-slate-200/70">Years Experience</span>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <span className="section-index">02 / About VELHU</span>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">Learning designed for real progress.</h2>
            <p className="mt-6 text-lg leading-8 text-[rgba(226,232,240,0.80)]">
              VELHU helps learners build practical, career-ready skills through focused courses, supportive mentoring, and real-world projects.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <ScrollReveal key={item} delay={index * 0.06}>
                <div className="glass-card flex items-center gap-3 p-4">
                  <CheckCircle2 className="shrink-0 text-blue-200" size={20} />
                  <span className="text-sm font-semibold text-slate-100">{item}</span>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
