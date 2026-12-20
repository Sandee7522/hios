export const metadata = {
  title: "VELHU Course Categories | Learn. Build. Grow.",
  description: "Browse VELHU course categories including development, marketing, and free webinars.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "VELHU Course Categories",
    description: "Find the right VELHU learning path and explore available courses.",
    url: "/categories",
    siteName: "VELHU",
    type: "website",
    images: ["/velhu-logo.avif"],
  },
};

export default function CategoriesLayout({ children }) {
  return children;
}
