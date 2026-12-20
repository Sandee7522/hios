export const metadata = {
  title: "VELHU Courses | Learn. Build. Grow.",
  description: "Explore VELHU practical courses, mentor-led programs, and free webinars with certificates.",
  alternates: { canonical: "/courses" },
  openGraph: {
    title: "Explore VELHU Courses",
    description: "Discover structured learning paths and courses for career-ready skills.",
    url: "/courses",
    siteName: "VELHU",
    type: "website",
    images: ["/velhu-logo.avif"],
  },
};

export default function CoursesLayout({ children }) {
  return children;
}
