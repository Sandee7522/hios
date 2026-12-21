import connectDB from "@/config/database";
import { Courses } from "@/models/schemaModal";
import { CourseSchema } from "@/components/seo/JsonLd";
import { getAbsoluteSiteUrl, getSiteUrl } from "@/lib/siteUrl";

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
    const baseUrl = getSiteUrl();
    const canonicalUrl = getAbsoluteSiteUrl(`/courses/${encodeURIComponent(slug)}`);

    return {
        title,
        description,
        metadataBase: new URL(baseUrl),
        alternates: {
            canonical: `/courses/${encodeURIComponent(slug)}`,
        },
        openGraph: {
            title,
            description,
            type: "website",
            url: canonicalUrl,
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

export default async function CourseLayout({ children, params }) {
    const { slug } = await params;
    let course = null;

    try {
        await connectDB();
        course = await Courses.findOne({
            slug,
            isPublished: true,
            status: "published",
        }).select("title slug description shortDescription").lean();
    } catch (error) {
        console.error("Course schema lookup failed:", error);
    }

    const baseUrl = getSiteUrl();

    const fallbackCourse = {
        title: courseNames[slug] || "VELHU Course",
        slug,
        description: `Explore ${courseNames[slug] || "this course"} at VELHU.`,
    };

    return (
        <>
            <CourseSchema course={course || fallbackCourse} baseUrl={baseUrl} />
            {children}
        </>
    );
}
