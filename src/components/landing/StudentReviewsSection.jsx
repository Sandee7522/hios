"use client";

import { useCallback, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { GET_STUDENT_REVIEWS } from "@/app/dashboard/utils/api";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function StudentReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${GET_STUDENT_REVIEWS}?limit=12`);
      const payload = await response.json();
      if (!response.ok || payload?.status !== 200) {
        throw new Error(payload?.message || "Failed to load student reviews.");
      }
      setReviews(Array.isArray(payload?.data) ? payload.data : []);
    } catch (fetchError) {
      setError(fetchError?.message || "Failed to load student reviews.");
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  return (
    <section className="mt-12">
      <div className="mb-7 text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-blue-100/70">STUDENT STORIES</p>
        <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">Hear From Our Students</h2>
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="glass-card h-[260px] animate-pulse p-6">
              <div className="h-12 w-12 rounded-full bg-white/[0.10]" />
              <div className="mt-5 h-4 w-4/5 rounded-full bg-white/[0.10]" />
              <div className="mt-3 h-4 w-full rounded-full bg-white/[0.07]" />
              <div className="mt-3 h-4 w-3/4 rounded-full bg-white/[0.07]" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass-card py-10 text-center">
          <p className="text-slate-100">Unable to load student reviews.</p>
          <button type="button" onClick={fetchReviews} className="btn-glass mt-5">Retry</button>
        </div>
      ) : reviews.length === 0 ? (
        <div className="glass-card py-10 text-center text-slate-200/70">Student reviews will appear here soon.</div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article key={review._id} className="glass-card flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 bg-gradient-to-br from-blue-300/30 to-indigo-500/30 text-sm font-black text-white">
                  {initials(review.learnerName)}
                </div>
                <div className="flex items-center gap-1 text-amber-300" aria-label={`${review.rating} out of 5 stars`}>
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold text-white">{Number(review.rating).toFixed(1)}</span>
                </div>
              </div>
              <blockquote className="mt-5 flex-1 text-sm leading-7 text-slate-100/80">&ldquo;{review.comment}&rdquo;</blockquote>
              <span className="glass-pill mt-5 self-start px-3 py-1.5 text-xs font-semibold text-blue-100">
                {review.courseTitle}
              </span>
              <div className="mt-4">
                <p className="font-bold text-white">{review.learnerName}</p>
                <p className="mt-1 text-xs text-slate-300/65">{review.roleTag}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
