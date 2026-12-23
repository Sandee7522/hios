import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/siteUrl";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "VELHU | Learn. Build. Grow.",
  description: "Discover structured online and blended courses, mentor guidance, and practical projects with VELHU.",
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VELHU | Learn. Build. Grow.",
    description: "Discover structured online and blended courses, mentor guidance, and practical projects with VELHU.",
    url: "/",
    siteName: "VELHU",
    type: "website",
    images: ["/velhu-logo.avif"],
  },
  icons: {
    icon: "/velhu-logo.avif",
    shortcut: "/velhu-logo.avif",
    apple: "/velhu-logo.avif",
  },
};

import Providers from "./providers";
import GlobalCallChrome from "@/components/common/GlobalCallChrome";
import { OrganizationSchema } from "@/components/seo/JsonLd";

const baseUrl = getSiteUrl();

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${geistMono.variable} antialiased`}
      >
        <OrganizationSchema baseUrl={baseUrl} />
        <Providers>{children}</Providers>
        <GlobalCallChrome />
      </body>
    </html>
  );
}
