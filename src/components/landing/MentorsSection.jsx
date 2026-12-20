"use client";

import { useState } from "react";
import { mentors } from "@/data/mentors";
import ScrollReveal from "@/components/common/ScrollReveal";
import TiltCard3D from "@/components/common/TiltCard3D";

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function MentorPortrait({ mentor }) {
  const [failed, setFailed] = useState(false);

  if (!mentor.image || failed) {
    return (
      <div
        className="grid h-full w-full place-items-center bg-[linear-gradient(145deg,rgba(96,165,250,0.24),rgba(49,46,129,0.48)_58%,rgba(30,64,175,0.38))]"
        role="img"
        aria-label={`${mentor.name} - Mentor at VELHU`}
      >
        <span className="text-5xl font-black tracking-[-0.06em] text-white/95 md:text-6xl">
          {getInitials(mentor.name)}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={mentor.image}
      alt={`${mentor.name} - Mentor at VELHU`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-contain object-center"
      onError={() => setFailed(true)}
    />
  );
}

export default function MentorsSection() {
  return (
    <section id="mentors" className="section-shell">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <ScrollReveal className="mb-10 text-center md:mb-12">
          <span className="glass-pill inline-flex items-center px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-100/85">
            Expert Mentors
          </span>
          <h2 className="mt-5 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">
            Meet Your Mentors
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-200/70 md:text-lg">
            Learn directly from dedicated mentors guiding you step by step.
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-6">
          {mentors.map((mentor, index) => (
            <ScrollReveal
              key={mentor.name}
              delay={index * 0.07}
              className="flex w-full min-w-0 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
            >
              <TiltCard3D className="relative h-full w-full">
                <article className="glass-card flex h-full flex-col overflow-hidden rounded-[16px] border border-white/[0.16] bg-white/[0.07]">
                  <div className="aspect-square w-full overflow-hidden rounded-t-[16px] border-b border-white/[0.10] bg-[#0d1e5b]/80">
                    <MentorPortrait mentor={mentor} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-black text-white">{mentor.name}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="glass-pill px-3 py-1.5 text-xs font-semibold text-blue-50/90">
                        {mentor.experience.replace(" Experience", " Exp.").replace("Year Experience", "Year Exp.")}
                      </span>
                      <span className="glass-pill px-3 py-1.5 text-xs font-semibold text-blue-50/90">
                        {mentor.qualification}
                      </span>
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
