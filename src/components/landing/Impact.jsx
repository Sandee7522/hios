"use client";

import AnimatedCounter from "@/components/common/AnimatedCounter";
import ScrollReveal from "@/components/common/ScrollReveal";

export default function Impact() {
  const stats = [
    ["10,000+", "Active Learners"],
    ["100+", "Courses Offered"],
    ["50+", "Expert Mentors"],
    ["95%", "Success Rate"],
  ];
  return (
    <section className="px-5 py-10 md:px-8">
      <div className="glass-card mx-auto grid max-w-[1380px] grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
        {stats.map(([value, label], index) => (
          <ScrollReveal key={label} delay={index * 0.08} className="px-4 py-8 text-center">
            <div className="text-3xl font-black text-white md:text-5xl"><AnimatedCounter value={value} /></div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200/65">{label}</div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
