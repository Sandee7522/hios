export default function JsonLd({ data }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

export function OrganizationSchema({ baseUrl }) {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                name: "VELHU",
                url: baseUrl,
                logo: `${baseUrl}/velhu-logo.avif`,
                email: "velhusupport@gmail.com",
                telephone: "+91-97944-03924",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Noida",
                    addressRegion: "Delhi NCR",
                    addressCountry: "IN",
                },
                parentOrganization: {
                    "@type": "Organization",
                    name: "VELHU",
                    url: "https://www.vellhu.com/",
                },
            }}
        />
    );
}

export function CourseSchema({ course, baseUrl }) {
    if (!course?.title) return null;

    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "Course",
                name: course.title,
                description:
                    course.shortDescription ||
                    course.description ||
                    `Explore ${course.title} with VELHU.`,
                provider: {
                    "@type": "Organization",
                    name: "VELHU",
                    url: baseUrl,
                },
                url: `${baseUrl}/courses/${encodeURIComponent(course.slug)}`,
            }}
        />
    );
}

export function FAQPageSchema({ faqs }) {
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: faq.answer,
                    },
                })),
            }}
        />
    );
}
