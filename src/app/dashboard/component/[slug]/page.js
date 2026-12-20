"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function LegacyCourseDetailRedirect() {
  const { slug } = useParams();
  const router = useRouter();

  useEffect(() => {
    router.replace(slug ? `/courses/${slug}` : "/dashboard/courses");
  }, [router, slug]);

  return null;
}
