"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/landing/Navbar";
import Programs from "@/components/landing/Programs";

function CoursesContent() {
  const searchParams = useSearchParams();
  const initialCategory = useMemo(() => searchParams.get("category") || "All", [searchParams]);

  return (
    <div className="velhu-shell text-foreground">
      <Navbar />
      <main className="pt-14">
        <Programs initialCategory={initialCategory} />
      </main>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CoursesContent />
    </Suspense>
  );
}
