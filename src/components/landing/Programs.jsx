"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Clock3, Search, Signal } from "lucide-react";
import { GET_ALL_COURSES } from "@/app/dashboard/utils/api";
import CourseImage from "./CourseImage";
import ScrollReveal from "@/components/common/ScrollReveal";
import TiltCard3D from "@/components/common/TiltCard3D";
import { useRouter } from "next/navigation";
import StudentReviewsSection from "./StudentReviewsSection";

const levelLabels = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export default function Programs({ initialCategory = "All" }) {
  const router = useRouter();
  const [courses, setCourses] = useState([]);
  const [activeTab, setActiveTab] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(GET_ALL_COURSES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          search: "",
          page: 1,
          pageSize: 100,
          sort: "desc",
          sortBy: "created_at",
          isPublished: true,
        }),
      });
      const text = await response.text();
      let data;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        throw new Error("The courses API returned an invalid response.");
      }
      if (!response.ok || data?.status !== 200) {
        throw new Error(data?.message || "Failed to load courses.");
      }
      const courseList =
        data?.data?.data ||
        data?.data ||
        [];
      setCourses(Array.isArray(courseList) ? courseList : []);
    } catch (fetchError) {
      setError(fetchError?.message || "Failed to load courses.");
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    setActiveTab(initialCategory);
  }, [initialCategory]);

  const tabs = useMemo(() => {
    return [
      "All",
      "Data Science & Analytics",
      "AI/ML Engineering",
      "Digital Marketing With AI",
      "Banking & Finance",
      "The Marketing Garage",
      "Software Development Courses",
      "DSA Courses",
      "Video Editing",
    ];
  }, []);

  const selectCategory = useCallback((category) => {
    setActiveTab(category);
    setQuery("");
    const params = new URLSearchParams(window.location.search);
    if (category === "All") params.delete("category");
    else params.set("category", category);
    const nextUrl = params.toString() ? `/courses?${params.toString()}` : "/courses";
    router.replace(nextUrl, { scroll: false });
  }, [router]);

  const visibleCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return courses.filter((course) => {
      const categoryName = course.categoryId?.name || "";
      const matchesTab = activeTab === "All" || categoryName === activeTab;
      const searchable = `${course.title || ""} ${course.description || ""} ${course.shortDescription || ""} ${categoryName} ${(course.tags || []).join(" ")}`.toLowerCase();
      return matchesTab && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeTab, courses, query]);

  return (
    <section id="programs" className="section-shell">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div id="categories" className="mb-8">
          <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white md:text-6xl">
            Explore VELHU programs.
          </h2>
        </div>

        <div className="glass-card mb-8 flex flex-col gap-3 p-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100/70" size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              disabled={loading || Boolean(error)}
              placeholder="Search courses, skills, or format"
              className="h-12 w-full rounded-full border border-white/15 bg-white/[0.07] pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-300/55 focus:border-blue-300/70 focus:ring-2 focus:ring-blue-400/30"
            />
          </label>
          <div className="no-scrollbar flex gap-1 overflow-x-auto whitespace-nowrap" role="tablist" aria-label="Course category filters">
            {(query.trim() || activeTab !== "All") && (
              <button
                type="button"
                onClick={() => selectCategory("All")}
                className="btn-ghost shrink-0"
              >
                Clear Filters
              </button>
            )}
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => selectCategory(tab)}
                className={`btn-tab ${activeTab === tab ? "active" : ""}`}
              >
                {tab === "Free" ? "Free Webinars" : tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading courses">
            {[1, 2, 3].map((item) => (
              <div key={item} className="glass-card h-[520px] animate-pulse p-3">
                <div className="h-52 rounded-[12px] bg-white/[0.08]" />
                <div className="mt-5 h-3 w-24 rounded-full bg-white/[0.08]" />
                <div className="mt-4 h-7 w-4/5 rounded-full bg-white/[0.10]" />
                <div className="mt-5 h-3 w-full rounded-full bg-white/[0.07]" />
                <div className="mt-3 h-3 w-11/12 rounded-full bg-white/[0.07]" />
                <div className="mt-8 h-11 w-full rounded-full bg-white/[0.08]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-card py-12 text-center">
            <p className="text-slate-100">Unable to load courses.</p>
            <p className="mt-2 text-sm text-slate-300/70">{error}</p>
            <button type="button" onClick={fetchCourses} className="btn-glass mt-5">
              Retry
            </button>
          </div>
        ) : visibleCourses.length === 0 ? (
          <div className="glass-card py-12 text-center text-slate-200/70">
            {courses.length === 0 ? "No courses available right now." : "No matching courses found."}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course, index) => {
              const categoryName = course.categoryId?.name || "Course";
              const level = levelLabels[course.level] || course.level || "All Levels";
              const isFree = Number(course.totalFee || course.price || 0) === 0;
              return (
                <ScrollReveal key={course._id} delay={(index % 3) * 0.08}>
                  <TiltCard3D className="relative h-full">
                    <article className="glass-card flex h-full min-h-[520px] flex-col overflow-hidden p-3">
                      <div className="relative">
                        <CourseImage
                          src={course.thumbnail || ""}
                          alt={`VELHU ${course.title} course and practical learning preview`}
                          className="h-52 w-full rounded-[12px] object-cover"
                          fallbackLabel={`${course.title} course preview`}
                        />
                        <span className={`glass-pill absolute left-3 top-3 px-3 py-1.5 text-[10px] font-black tracking-[0.10em] ${isFree ? "border-emerald-200/40 bg-emerald-300/15 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,.25)]" : "text-white"}`}>
                          {isFree ? "FREE • CERTIFICATE" : "VELHU COURSE"}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-blue-100/65">
                          {String(index + 1).padStart(2, "0")} / {categoryName.toUpperCase()}
                        </span>
                        <h3 className="mt-3 text-xl font-bold text-white">{course.title}</h3>
                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-200/72">
                          {course.shortDescription || course.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200/75">
                          <span className="glass-pill flex items-center gap-1.5 px-3 py-2">
                            <Signal size={13} />{level}
                          </span>
                          {course.duration?.hours ? (
                            <span className="glass-pill flex items-center gap-1.5 px-3 py-2">
                              <Clock3 size={13} />{course.duration.hours} hours
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                          <Link href={`/courses/${course.slug}`} className="btn-accent">
                            {isFree ? "Register Free" : "Enroll Now"} <ArrowRight size={16} />
                          </Link>
                          <Link href={`/courses/${course.slug}`} className="btn-glass">
                            View Syllabus
                          </Link>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </ScrollReveal>
              );
            })}
          </div>
        )}

        <div id="community" className="glass-card mt-8 grid gap-6 overflow-hidden p-6 md:grid-cols-[1.1fr_.9fr] md:items-center md:p-8">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-blue-100/70">VELHU COMMUNITY</p>
            <h3 className="mt-3 text-3xl font-black text-white">Join Our Community &amp; Get Access to</h3>
            <p className="mt-2 text-xl font-bold text-blue-100">Latest Updates By Top Mentors</p>
            <p className="mt-4 max-w-2xl leading-7 text-slate-200/72">
              Stay close to live doubt sessions, webinar alerts, project feedback, and practical career roadmaps from experienced mentors.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/contact" className="btn-accent">Join Community <ArrowRight size={16} /></Link>
            <a href="tel:+918368427931" className="btn-glass">Call Now</a>
          </div>
        </div>

        <StudentReviewsSection />

        <div className="glass-card mt-12 grid gap-6 overflow-hidden p-6 md:grid-cols-[1.05fr_.95fr] md:items-center md:p-8">
          <div>
            <span className="glass-pill inline-flex items-center gap-2 px-3 py-2 text-xs font-bold text-blue-100">
              <Award size={16} />VELHU CERTIFICATE
            </span>
            <h3 className="mt-4 text-3xl font-black text-white">Industry-Recognized Completion Certificates</h3>
            <p className="mt-3 max-w-xl leading-7 text-slate-200/72">
              Complete projects, assessments, and mentor checkpoints to earn a certificate that validates practical skills.
            </p>
          </div>
          <TiltCard3D className="relative mx-auto w-full max-w-md rounded-[18px] border border-white/25 bg-gradient-to-br from-white/[0.14] to-blue-300/[0.06] p-6 text-center shadow-[0_20px_50px_rgba(2,6,23,.38)]" tilt={5}>
            <div className="mx-auto grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-white/30 bg-white p-1 shadow-[0_8px_24px_rgba(2,6,23,.28)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/velhu-logo.avif" alt="VELHU" width={48} height={48} className="h-full w-full rounded-full object-cover" />
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-blue-100/70">CERTIFICATE OF COMPLETION</p>
            <p className="mt-3 text-lg font-bold text-white">VELHU Learner</p>
            <p className="mt-2 text-sm text-slate-200/70">Course Completion &amp; Practical Project</p>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
