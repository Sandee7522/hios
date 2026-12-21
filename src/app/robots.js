import { getAbsoluteSiteUrl } from "@/lib/siteUrl";

export default function robots() {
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
        sitemap: getAbsoluteSiteUrl("/sitemap.xml"),
    };
}
