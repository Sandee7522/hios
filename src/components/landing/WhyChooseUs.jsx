"use client";

import { Award, Briefcase, CalendarCheck, MessageCircleMore, Presentation, Users } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import TiltCard3D from "@/components/common/TiltCard3D";

export default function WhyChooseUs() {
  const features = [
    ["Live Interactive Mentorship", "Learn directly with experienced instructors in live sessions.", Presentation],
    ["Hands-On Real-World Projects", "Build practical work that demonstrates your skills.", Briefcase],
    ["Doubt Solving & Community", "Get peer support and clear doubts faster.", MessageCircleMore],
    ["Resume & Interview Guidance", "Prepare for applications and professional interviews.", Award],
    ["Flexible Live + Recorded Access", "Learn on schedule with live and recorded sessions.", CalendarCheck],
    ["Verified Certificate", "Earn a completion certificate for your portfolio.", Award],
  ];
  return (
    <section id="why-us" className="section-shell">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="mb-10 text-center">
          <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">Everything you need to keep learning.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, copy, Icon], index) => (
            <ScrollReveal key={title} delay={index * 0.07}>
              <TiltCard3D className="relative">
                <article className="glass-card flex items-start gap-4 p-5">
                  <div className="glass-pill grid h-12 w-12 shrink-0 place-items-center text-blue-100"><Icon size={21} /></div>
                  <div>
                    <h3 className="font-bold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-200/70">{copy}</p>
                  </div>
                </article>
              </TiltCard3D>
            </ScrollReveal>
          ))}
        </div>
        <div className="glass-card mt-8 flex flex-col gap-6 overflow-hidden p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <span className="glass-pill border-emerald-200/30 bg-emerald-300/10 px-3 py-2 text-xs font-bold text-emerald-100">FREE • CERTIFICATE</span>
            <h3 className="mt-4 text-2xl font-black text-white md:text-3xl">Join an upcoming free webinar session</h3>
            <p className="mt-2 text-slate-200/72">Explore coding, AI tools, and career growth with expert-led live workshops.</p>
          </div>
          <Link href="/courses/free-webinars-with-certificate" className="btn-accent shrink-0">Register Free <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
