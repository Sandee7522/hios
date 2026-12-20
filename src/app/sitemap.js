import connectDB from "@/config/database";
import { Courses } from "@/models/schemaModal";

export const dynamic = "force-dynamic";

function getBaseUrl() {
    const configuredUrl =
        process.env.NEXT_PUBLIC_SITE_URL ||
        process.env.SITE_URL ||
        "https://skills.vellhu.co";

    return configuredUrl.replace(/\/+$/, "");
}

export default async function sitemap() {
    const baseUrl = getBaseUrl();
    const now = new Date();

    const staticPages = [
        {
            url: `${baseUrl}/`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/categories`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/courses`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/#faq`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.4,
        },
        {
            url: `${baseUrl}/terms-of-service`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.4,
        },
        {
            url: `${baseUrl}/cookie-policy`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/applynow`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.6,
        },
    ];

    let coursePages = [];

    try {
        await connectDB();
        const courses = await Courses.find({
            isPublished: true,
            status: "published",
            slug: { $exists: true, $nin: [null, ""] },
        })
            .select("slug updated_at publishedAt created_at")
            .lean();

        coursePages = courses.map((course) => ({
            url: `${baseUrl}/courses/${encodeURIComponent(course.slug)}`,
            lastModified:
                course.updated_at ||
                course.publishedAt ||
                course.created_at ||
                now,
            changeFrequency: "weekly",
            priority: 0.8,
        }));
    } catch (error) {
        console.error("Sitemap course lookup failed:", error);
    }

    const fivePrograms = [
        "frontend-development",
        "backend-development",
        "full-stack-development",
        "digital-marketing",
        "free-webinars-with-certificate",
    ];

    const knownCourseUrls = new Set(coursePages.map((entry) => entry.url));
    for (const slug of fivePrograms) {
        const url = `${baseUrl}/courses/${slug}`;
        if (!knownCourseUrls.has(url)) {
            coursePages.push({
                url,
                lastModified: now,
                changeFrequency: "weekly",
                priority: 0.8,
            });
        }
    }

    return [...staticPages, ...coursePages];
}
