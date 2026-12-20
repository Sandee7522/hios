"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Clock3, Radio, Search, Signal } from "lucide-react";
import CourseImage from "./CourseImage";

const courses = [
  {
    name: "Frontend Development",
    category: "Development",
    level: "Beginner to Intermediate",
    format: "Live + Recorded",
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    highlights: ["HTML5, CSS3 & modern JavaScript", "React.js and responsive UI", "Real-world projects with certificate"],
  },
  {
    name: "Backend Development",
    category: "Development",
    level: "Intermediate",
    format: "Live + Recorded",
    badge: "LIVE",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=85",
    highlights: ["Node.js, Express & REST APIs", "SQL/MongoDB and authentication", "Deployment practice with certificate"],
  },
  {
    name: "Full Stack Development",
    category: "Development",
    level: "Beginner to Pro",
    format: "Live Interactive",
    badge: "LIVE",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    highlights: ["Complete MERN/web stack", "End-to-end capstones & Git", "Doubt sessions and career assistance"],
  },
  {
    name: "Digital Marketing",
    category: "Marketing",
    level: "Beginner to Intermediate",
    format: "Live + Recorded",
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    highlights: ["SEO and social media growth", "Performance ads & content strategy", "Analytics, campaigns and certificate"],
  },
  {
    name: "Free Webinars with Certificate",
    category: "Free",
    level: "All Levels",
    format: "Live Session",
    badge: "FREE • CERTIFICATE",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=85",
    highlights: ["Coding and AI tool workshops", "Career growth expert sessions", "Instant participation certificate"],
  },
];

export default function Programs() {
  const [activeTab, setActiveTab] = useState("All");
  const [query, setQuery] = useState("");
  const tabs = ["All", "Development", "Marketing", "Free"];

  const visibleCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesTab = activeTab === "All" || course.category === activeTab;
      const matchesQuery = !normalizedQuery || `${course.name} ${course.category} ${course.level} ${course.format}`.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);

  return (
    <section id="programs" className="section-shell">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div id="categories" className="mb-8">
          <span className="section-index">03 / Courses</span>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">Explore VELHU programs.</h2>
        </div>

        <div className="glass-card mb-8 flex flex-col gap-3 p-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100/70" size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses, skills, or format"
              className="h-12 w-full rounded-full border border-white/15 bg-white/[0.07] pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-300/55 focus:border-blue-300/70 focus:ring-2 focus:ring-blue-400/30"
            />
          </label>
          <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Course category filters">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`btn-tab ${activeTab === tab ? "active" : ""}`}
              >
                {tab === "Free" ? "Free Webinars" : tab}
              </button>
            ))}
          </div>
        </div>

        {visibleCourses.length === 0 ? (
          <div className="glass-card py-12 text-center text-slate-200/70">No matching VELHU courses found.</div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course, index) => (
              <article key={course.name} className="glass-card flex h-full min-h-[520px] flex-col overflow-hidden p-3">
                <div className="relative">
                  <CourseImage
                    src={course.image}
                    alt={`VELHU ${course.name} course and practical learning preview`}
                    className="h-52 w-full rounded-[12px] object-cover"
                    fallbackLabel={`${course.name} course preview`}
                  />
                  <span className={`glass-pill absolute left-3 top-3 px-3 py-1.5 text-[10px] font-black tracking-[0.10em] ${course.category === "Free" ? "border-emerald-200/40 bg-emerald-300/15 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,.25)]" : "text-white"}`}>
                    {course.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-blue-100/65">{String(index + 1).padStart(2, "0")} / {course.category.toUpperCase()}</span>
                  <h3 className="mt-3 text-xl font-bold text-white">{course.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200/75">
                    <span className="glass-pill flex items-center gap-1.5 px-3 py-2"><Signal size={13} />{course.level}</span>
                    <span className="glass-pill flex items-center gap-1.5 px-3 py-2">{course.format === "Live Interactive" || course.format === "Live Session" ? <Radio size={13} /> : <Clock3 size={13} />}{course.format}</span>
                  </div>
                  <ul className="mt-5 space-y-2 text-sm text-slate-200/72">
                    {course.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" /><span>{highlight}</span></li>
                    ))}
                  </ul>
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                    <Link href="/register" className={course.category === "Free" ? "btn-accent" : "btn-accent"}>
                      {course.category === "Free" ? "Register Free" : "Enroll Now"} <ArrowRight size={16} />
                    </Link>
                    <Link href="/register" className="btn-glass">View Syllabus</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="glass-card mt-8 grid gap-6 overflow-hidden p-6 md:grid-cols-[1.05fr_.95fr] md:items-center md:p-8">
          <div>
            <span className="glass-pill inline-flex items-center gap-2 px-3 py-2 text-xs font-bold text-blue-100"><Award size={16} />VELHU CERTIFICATE</span>
            <h3 className="mt-4 text-3xl font-black text-white">Industry-Recognized Completion Certificates</h3>
            <p className="mt-3 max-w-xl leading-7 text-slate-200/72">Complete projects, assessments, and mentor checkpoints to earn a certificate that validates practical skills.</p>
          </div>
          <div className="relative mx-auto w-full max-w-md rounded-[18px] border border-white/25 bg-gradient-to-br from-white/[0.14] to-blue-300/[0.06] p-6 text-center shadow-[0_20px_50px_rgba(2,6,23,.38)]">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 font-black text-white">V</div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-blue-100/70">CERTIFICATE OF COMPLETION</p>
            <p className="mt-3 text-lg font-bold text-white">VELHU Learner</p>
            <p className="mt-2 text-sm text-slate-200/70">Course Completion &amp; Practical Project</p>
          </div>
        </div>
      </div>
    </section>
  );
}
