"use client";

import { Quote, Star } from "lucide-react";
import CourseImage from "./CourseImage";
import ScrollReveal from "@/components/common/ScrollReveal";

export default function Testimonials() {
  return (
    <section id="blog" className="section-shell">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="mb-10">
          <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">Trusted by ambitious learners.</h2>
        </div>
        <ScrollReveal className="relative max-w-5xl">
          <div className="glass-card relative p-7 md:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-white/[0.08]" />
            <blockquote className="max-w-4xl text-2xl font-semibold leading-relaxed text-slate-100 md:text-4xl">
              “VELHU gave me a clear learning path and the confidence to finish practical projects. My mentor feedback made every lesson easier to apply in my job.”
            </blockquote>
            <div className="mt-10 flex items-center gap-4">
              <CourseImage
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85"
                alt="VELHU learner portrait for a professional course testimonial"
                className="h-14 w-14 min-h-14 rounded-full object-cover"
                fallbackLabel="VELHU learner"
              />
              <div>
                <div className="font-bold text-white">Aarav Mehta</div>
                <div className="mt-1 text-sm text-blue-100/65">Product Analyst Learner</div>
                <div className="mt-2 flex text-blue-100" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
