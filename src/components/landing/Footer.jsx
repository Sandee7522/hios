import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[rgba(6,13,41,0.72)] backdrop-blur-[16px]">
      <div className="mx-auto max-w-[1380px] px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label="VELHU home">
              <span className="grid h-10 w-10 place-items-center border border-white/20 bg-white/[0.08] text-sm font-black text-white [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]">V</span>
              <span className="text-xl font-black text-white">VELHU</span>
            </Link>
            <p className="mt-5 max-w-sm leading-7 text-slate-200/65">Learn. Build. Grow. <span className="block font-mono text-xs tracking-[0.14em] text-blue-100/60">ONLINE &amp; BLENDED LEARNING</span></p>
          </div>
          <div>
            <h3 className="font-bold text-white">Quick Links</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-200/65">
              <Link className="block hover:text-white" href="#about">About</Link>
              <Link className="block hover:text-white" href="#programs">Courses</Link>
              <Link className="block hover:text-white" href="#categories">Categories</Link>
              <Link className="block hover:text-white" href="/dashboard">Dashboard</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-white">Popular Courses</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-200/65">
              <Link className="block hover:text-white" href="#programs">Frontend Development</Link>
              <Link className="block hover:text-white" href="#programs">Backend Development</Link>
              <Link className="block hover:text-white" href="#programs">Full Stack Development</Link>
              <Link className="block hover:text-white" href="#programs">Digital Marketing</Link>
              <Link className="block text-emerald-100 hover:text-white" href="#programs">Free Webinars with Certificate</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-white">Contact</h3>
            <div className="mt-5 space-y-4 text-sm text-slate-200/65">
              <p className="flex gap-3"><MapPin size={17} className="shrink-0 text-blue-100" />Noida, Delhi NCR</p>
              <a className="flex gap-3 hover:text-white" href="tel:+918368427931"><Phone size={17} className="shrink-0 text-blue-100" />+91 83684 27931</a>
              <a className="flex gap-3 hover:text-white" href="mailto:velhusupport@gmail.com"><Mail size={17} className="shrink-0 text-blue-100" />velhusupport@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-slate-300/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 VELHU. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
