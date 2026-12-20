import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    "https://skills.vellhu.co"
  ),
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
import Footer from "@/components/landing/Footer";
import { OrganizationSchema } from "@/components/seo/JsonLd";

const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    "https://skills.vellhu.co"
).replace(/\/+$/, "");

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${geistMono.variable} antialiased`}
      >
        <OrganizationSchema baseUrl={baseUrl} />
        <Providers>{children}</Providers>
        <Footer />
      </body>
    </html>
  );
}
