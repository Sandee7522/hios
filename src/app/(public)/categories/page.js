"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import ScrollReveal from "@/components/common/ScrollReveal";
import TiltCard3D from "@/components/common/TiltCard3D";
import { GET_ALL_COURSES } from "@/app/dashboard/utils/api";

const descriptions = {
  Development: "Build practical, career-ready skills across modern software and web technologies.",
  Marketing: "Learn audience, content, campaign, and analytics skills through applied projects.",
  "Free Webinars": "Join mentor-led introductory sessions and earn a participation certificate.",
};

export default function CategoriesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(GET_ALL_COURSES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ search: "", page: 1, pageSize: 100, sort: "desc", sortBy: "created_at", isPublished: true }),
      });
      const text = await response.text();
      let data;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        throw new Error("The course API returned an invalid response.");
      }
      if (!response.ok || data?.status !== 200) throw new Error(data?.message || "Failed to load categories.");
      const list = data?.data?.data || data?.data || [];
      setCourses(Array.isArray(list) ? list : []);
    } catch (fetchError) {
      setError(fetchError?.message || "Failed to load categories.");
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCourses(); }, [fetchCourses]);

  const categories = useMemo(() => {
    const counts = new Map();
    courses.forEach((course) => {
      const name = course.categoryId?.name || course.category?.name;
      if (name) counts.set(name, (counts.get(name) || 0) + 1);
    });
    return Array.from(counts, ([name, count]) => ({
      name,
      count,
      description: descriptions[name] || `Explore VELHU ${name} courses and practical learning paths.`,
    }));
  }, [courses]);

  return (
    <div className="velhu-shell text-foreground">
      <Navbar />
      <main>
        <section className="section-shell pt-32 md:pt-36">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <ScrollReveal className="glass-card relative overflow-hidden px-6 py-14 md:px-12 md:py-16">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-400/20 blur-[80px]" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-100/70">Home / Categories</p>
                <h1 className="mt-5 text-5xl font-black tracking-[-0.055em] text-white md:text-7xl">Explore Categories</h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/75">Find the right VELHU learning path and view every course in that category.</p>
              </div>
            </ScrollReveal>

            {loading ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading categories">
                {[1, 2, 3].map((item) => <div key={item} className="glass-card h-64 animate-pulse" />)}
              </div>
            ) : error ? (
              <div className="glass-card mt-10 py-12 text-center">
                <p className="text-slate-100">Unable to load categories.</p>
                <p className="mt-2 text-sm text-slate-300/70">{error}</p>
                <button type="button" onClick={fetchCourses} className="btn-glass mt-5">Retry</button>
              </div>
            ) : categories.length === 0 ? (
              <div className="glass-card mt-10 py-12 text-center text-slate-200/70">No categories available right now.</div>
            ) : (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categories.map((category, index) => (
                  <ScrollReveal key={category.name} delay={index * 0.07}>
                    <TiltCategoryCard category={category} />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function TiltCategoryCard({ category }) {
  return (
    <TiltCard3D className="relative h-full">
      <article className="glass-card flex h-full min-h-[250px] flex-col p-6">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/[0.08] text-blue-100">
          <BookOpen size={22} />
        </div>
        <h2 className="mt-5 text-2xl font-black text-white">{category.name}</h2>
        <p className="mt-3 flex-1 leading-7 text-slate-200/72">{category.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-blue-100/75">{category.count} {category.count === 1 ? "course" : "courses"}</span>
          <Link href={`/courses?category=${encodeURIComponent(category.name)}`} className="btn-glass px-4 py-2 text-sm">View Courses <ArrowRight size={16} /></Link>
        </div>
      </article>
    </TiltCard3D>
  );
}
