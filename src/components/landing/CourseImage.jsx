"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";

export default function CourseImage({
  src,
  alt,
  className = "",
  eager = false,
  fallbackLabel = "VELHU learning preview",
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`image-placeholder ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-2 px-4">
          <BookOpen size={26} className="text-blue-100" />
          <span className="text-xs font-bold tracking-wide">{fallbackLabel}</span>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
