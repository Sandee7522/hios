function getBaseUrl() {
    const configuredUrl =
        process.env.NEXT_PUBLIC_SITE_URL ||
        process.env.SITE_URL ||
        "https://skills.vellhu.co";

    return configuredUrl.replace(/\/+$/, "");
}

export default function robots() {
    const baseUrl = getBaseUrl();

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/admin",
                    "/api",
                    "/dashboard",
                    "/checkout",
                    "/login",
                    "/signup",
                    "/register",
                ],
            },
            {
                userAgent: "GPTBot",
                allow: "/",
                disallow: ["/admin", "/api", "/dashboard", "/checkout", "/login", "/signup", "/register"],
            },
            {
                userAgent: "OAI-SearchBot",
                allow: "/",
                disallow: ["/admin", "/api", "/dashboard", "/checkout", "/login", "/signup", "/register"],
            },
            {
                userAgent: "ChatGPT-User",
                allow: "/",
                disallow: ["/admin", "/api", "/dashboard", "/checkout", "/login", "/signup", "/register"],
            },
            {
                userAgent: "ClaudeBot",
                allow: "/",
                disallow: ["/admin", "/api", "/dashboard", "/checkout", "/login", "/signup", "/register"],
            },
            {
                userAgent: "PerplexityBot",
                allow: "/",
                disallow: ["/admin", "/api", "/dashboard", "/checkout", "/login", "/signup", "/register"],
            },
            {
                userAgent: "Google-Extended",
                allow: "/",
                disallow: ["/admin", "/api", "/dashboard", "/checkout", "/login", "/signup", "/register"],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
