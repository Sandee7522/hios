const courseNames = {
    "frontend-development": "Frontend Development",
    "backend-development": "Backend Development",
    "full-stack-development": "Full Stack Development",
    "digital-marketing": "Digital Marketing",
    "free-webinars-with-certificate": "Free Webinars with Certificate",
};

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const slugName = String(slug || "")
        .split("-")
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    const courseName = courseNames[slug] || slugName || "VELHU Course";
    const title = `${courseName} | VELHU`;
    const description = `Explore ${courseName} at VELHU. Review the curriculum, instructor details, and learning outcomes.`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: "website",
            images: ["/velhu-logo.avif"],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/velhu-logo.avif"],
        },
    };
}

export default function CourseLayout({ children }) {
    return children;
}
