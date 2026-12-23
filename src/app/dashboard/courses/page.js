"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import DashboardLayout from "../component/DashboardLayout";
import { GET_ALL_COURSES } from "../utils/api";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeFormat, setActiveFormat] = useState("All Formats");

  const categoryTabs = [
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
  const formatTabs = ["All Formats", "Live + Recorded", "Live Interactive"];

  const fetchCourses = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(GET_ALL_COURSES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: 1,
          pageSize: 100,
          sort: "desc",
          sortBy: "created_at",
          isPublished: true,
        }),
      });
      const data = await response.json();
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
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const formatDuration = (duration) => {
    if (!duration) return "Duration not set";
    if (typeof duration === "string") return duration;
    const hours = Number(duration.hours || 0);
    const minutes = Number(duration.minutes || 0);
    if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
    if (hours > 0) return `${hours} hours`;
    if (minutes > 0) return `${minutes} minutes`;
    return "Duration not set";
  };

  if (loading) {
    return (
      <DashboardLayout role="user">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Loading courses">
          {[1, 2, 3].map((item) => (
            <div key={item} className="glass-card h-72 animate-pulse p-5">
              <div className="h-36 rounded-xl bg-white/[0.08]" />
              <div className="mt-5 h-5 w-4/5 rounded-full bg-white/[0.10]" />
              <div className="mt-4 h-4 w-1/2 rounded-full bg-white/[0.07]" />
            </div>
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="user">
        <div className="glass-card mx-auto max-w-xl py-12 text-center">
          <p className="text-white">Unable to load courses.</p>
          <p className="mt-2 text-sm text-slate-300/70">{error}</p>
          <button type="button" onClick={fetchCourses} className="btn-glass mt-5">Retry</button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="user">
      <div className="mx-auto max-w-[1180px]">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-9">
          <h1 className="text-[26px] font-bold text-slate-800">Choose Your Path</h1>
        </motion.div>

        <div className="dashboard-filter-row no-scrollbar mb-1 flex gap-2 overflow-x-auto whitespace-nowrap">
          {categoryTabs.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`h-[44px] shrink-0 rounded-xl border px-4 text-sm transition ${
                activeCategory === category
                  ? "border-[#5673c4] bg-[#eef3ff] text-slate-950"
                  : "border-slate-200 bg-white text-slate-950 hover:border-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="dashboard-filter-row no-scrollbar mb-8 flex gap-2 overflow-x-auto whitespace-nowrap" aria-label="Course format filters">
          {formatTabs.map((format) => (
            <button
              key={format}
              type="button"
              onClick={() => setActiveFormat(format)}
              className={`h-10 shrink-0 rounded-full border px-4 text-xs font-semibold transition ${
                activeFormat === format
                  ? "border-[#ef4056] bg-[#fff5f6] text-slate-950"
                  : "border-slate-200 bg-white text-slate-950"
              }`}
            >
              {format}
            </button>
          ))}
        </div>

        {courses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-slate-500">
            No courses available right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {courses
              .filter((course) => {
                const categoryName =
                  course.categoryId?.name ||
                  course.category?.name ||
                  course.category ||
                  "";
                const matchesCategory = activeCategory === "All" || categoryName === activeCategory;
                const matchesFormat = activeFormat === "All Formats" || course.format === activeFormat;
                return matchesCategory && matchesFormat;
              })
              .map((course, i) => (
                <motion.div
                  key={course._id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                >
                  <Link href={`/courses/${course.slug}`} className="block overflow-hidden rounded-[12px] border border-slate-200 bg-white no-underline shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(15,23,42,0.12)]">
                    <div className="relative aspect-[16/8.8] overflow-hidden bg-slate-100">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/velhu-course-placeholder.svg"; }}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-slate-400">No Image</div>
                      )}
                    </div>
                    <div className="px-4 pb-4 pt-3">
                      <h3 className="line-clamp-2 min-h-[44px] text-[15px] font-bold leading-[22px] text-slate-800">
                        {course.title}
                      </h3>
                      <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-3 text-xs text-[#60739f]">
                        <span>{formatDuration(course.duration)}</span>
                        <span>{course.enrollmentCount || 0} Enrolled</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        )}

        {courses.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Top Pick Masterclass</h2>
            <div className="grid overflow-hidden rounded-[14px] border border-slate-200 bg-white md:grid-cols-[300px_1fr]">
              <div className="min-h-[210px] bg-gradient-to-br from-[#eef4ff] to-[#dbe8ff]">
                {courses[0]?.thumbnail ? (
                  <img src={courses[0].thumbnail} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">Masterclass</div>
                )}
              </div>
              <div className="flex flex-col justify-center px-6 py-5">
                <p className="text-[20px] font-bold leading-7 text-slate-800">{courses[0]?.title}</p>
                <p className="mt-4 text-sm text-[#60739f]">
                  Live session · Friday, 7:00 pm to 8:00 pm
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </DashboardLayout>
  );
}
