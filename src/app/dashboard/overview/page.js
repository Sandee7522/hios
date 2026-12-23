"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Clock3, GraduationCap } from "lucide-react";
import DashboardLayout from "../component/DashboardLayout";
import { USER_ENROLLMENTS, GET_ALL_COURSES } from "../utils/api";
import { requestWithAuth } from "../utils/apiClient";

export default function StudentOverviewPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOverview = async () => {
      try {
        const [enrollmentResponse, coursesResponse] = await Promise.all([
          requestWithAuth(USER_ENROLLMENTS, {
            method: "GET",
            allowedRoles: ["user", "student"],
          }),
          fetch(GET_ALL_COURSES, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ page: 1, pageSize: 3, sort: "desc", sortBy: "created_at", isPublished: true }),
          }).then((response) => response.json()),
        ]);

        if (enrollmentResponse?.success && Array.isArray(enrollmentResponse.data)) {
          setEnrollments(enrollmentResponse.data);
        }
        const courseList = coursesResponse?.data?.data || coursesResponse?.data || [];
        setCourses(Array.isArray(courseList) ? courseList : []);
      } catch (error) {
        console.error("Overview load failed:", error);
      } finally {
        setLoading(false);
      }
    };

    loadOverview();
  }, []);

  const completed = enrollments.filter((item) => Number(item.progress || 0) >= 100).length;
  const inProgress = enrollments.filter((item) => Number(item.progress || 0) > 0 && Number(item.progress || 0) < 100).length;
  const averageProgress = enrollments.length
    ? Math.round(enrollments.reduce((sum, item) => sum + Number(item.progress || 0), 0) / enrollments.length)
    : 0;

  const stats = [
    { label: "Enrolled Courses", value: enrollments.length, icon: GraduationCap, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "In Progress", value: inProgress, icon: Clock3, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <DashboardLayout role="user">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <p className="mb-1 text-sm font-medium text-[#5673c4]">STUDENT DASHBOARD</p>
          <h1 className="text-3xl font-bold text-slate-900">Overview</h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{loading ? "-" : stat.value}</p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                    <Icon className={stat.color} size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Learning progress</h2>
              <Link href="/dashboard/myCourses" className="text-sm font-semibold text-[#5673c4] no-underline">View all</Link>
            </div>

            {loading ? (
              <div className="h-32 animate-pulse rounded-xl bg-slate-100" />
            ) : enrollments.length === 0 ? (
              <div className="rounded-xl bg-slate-50 px-5 py-8 text-center">
                <BookOpen className="mx-auto mb-3 text-slate-400" size={30} />
                <p className="text-slate-600">You have not enrolled in a course yet.</p>
                <Link href="/dashboard/courses" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#5673c4] no-underline">
                  Explore courses <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-500">Overall completion</span>
                  <span className="font-semibold text-slate-800">{averageProgress}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-[#5673c4] transition-all" style={{ width: `${averageProgress}%` }} />
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Continue learning</h2>
            {loading ? (
              <div className="h-20 animate-pulse rounded-xl bg-slate-100" />
            ) : enrollments[0]?.courseId ? (
              <Link
                href={`/dashboard/component/modules?courseId=${enrollments[0].courseId._id}`}
                className="block rounded-xl bg-[#f4f7ff] p-4 no-underline"
              >
                <p className="line-clamp-2 font-semibold text-slate-900">{enrollments[0].courseId.title}</p>
                <p className="mt-2 text-sm text-[#5673c4]">Continue course</p>
              </Link>
            ) : (
              <p className="text-sm text-slate-500">No active course</p>
            )}
          </section>
        </div>

        {courses.length > 0 && (
          <section className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recommended courses</h2>
              <Link href="/dashboard/courses" className="text-sm font-semibold text-[#5673c4] no-underline">Browse all</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Link key={course._id} href={`/courses/${course.slug}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white no-underline shadow-sm">
                  <div className="h-36 bg-slate-100">
                    {course.thumbnail && <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />}
                  </div>
                  <div className="p-4">
                    <p className="line-clamp-2 font-semibold text-slate-900">{course.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
