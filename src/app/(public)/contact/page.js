import Navbar from "@/components/landing/Navbar";
import ContactPageClient from "./ContactPageClient";

export const metadata = {
  title: "Contact VELHU | Learn. Build. Grow.",
  description: "Contact VELHU for course guidance, mentor support, enrollment help, and learning enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact VELHU",
    description: "Speak with the VELHU team in Noida, Delhi NCR.",
    url: "/contact",
    siteName: "VELHU",
    type: "website",
    images: ["/velhu-logo.avif"],
  },
};

export default function ContactPage() {
  return (
    <div className="velhu-shell text-foreground">
      <Navbar />
      <ContactPageClient />
    </div>
  );
}
