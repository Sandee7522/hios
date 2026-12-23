export const DEFAULT_SITE_URL = "https://skills.vellhu.com";

export function getSiteUrl() {
    const configuredUrl =
        process.env.NEXT_PUBLIC_SITE_URL ||
        process.env.SITE_URL ||
        DEFAULT_SITE_URL;

    return String(configuredUrl).trim().replace(/\/+$/, "");
}

export function getAbsoluteSiteUrl(path = "") { 
    const baseUrl = getSiteUrl();
    const normalizedPath = String(path).trim();

    if (!normalizedPath) return baseUrl;
    if (/^https?:\/\//i.test(normalizedPath)) return normalizedPath.replace(/\/+$/, "");

    return `${baseUrl}/${normalizedPath.replace(/^\/+/, "")}`;
}
