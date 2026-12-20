"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ArrowRight, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import FaqSection from "@/components/landing/FaqSection";

export default function ContactPageClient() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || !validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Unable to send your message.");
      toast.success(data.message);
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (error) {
      toast.error(error.message || "Unable to send your message.");
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
  };

  return (
    <main>
      <section className="section-shell pt-32 md:pt-36">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <ScrollReveal className="glass-card relative overflow-hidden px-6 py-14 md:px-12 md:py-16">
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-400/20 blur-[80px]" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-100/70">Home / Contact</p>
              <h1 className="mt-5 text-5xl font-black tracking-[-0.055em] text-white md:text-7xl">Contact VELHU</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/75">Get course guidance, mentor support, and enrollment help from the VELHU team.</p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { icon: MapPin, label: "Location", value: "Noida, Delhi NCR", href: "https://www.vellhu.com/" },
                { icon: Phone, label: "Phone", value: "+91 97944 03924", href: "tel:+919794403924" },
                { icon: Mail, label: "Email", value: "velhusupport@gmail.com", href: "mailto:velhusupport@gmail.com" },
              ].map((item, index) => (
                <ScrollReveal key={item.label} delay={index * 0.06}>
                  <a href={item.href} target={item.label === "Location" ? "_blank" : undefined} rel={item.label === "Location" ? "noopener noreferrer" : undefined} className="glass-card flex h-full items-center gap-4 p-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[0.08] text-blue-100"><item.icon size={20} /></span>
                    <span><span className="block text-xs font-bold uppercase tracking-[0.14em] text-blue-100/60">{item.label}</span><span className="mt-1 block font-semibold text-white">{item.value}</span></span>
                  </a>
                </ScrollReveal>
              ))}
              <ScrollReveal delay={0.18}>
                <a href="https://www.vellhu.com/" target="_blank" rel="noopener noreferrer" className="glass-card flex h-full items-center justify-between gap-4 p-5 text-sm font-semibold text-white">
                  Visit VELLHU Parent Company <ArrowRight size={18} />
                </a>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.08}>
              <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8">
                <h2 className="text-2xl font-black text-white">Send us a message</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-slate-100">Name<input value={form.name} onChange={update("name")} disabled={submitting} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 text-white outline-none focus:border-blue-300/70" /></label>
                  <label className="text-sm font-semibold text-slate-100">Email<input type="email" value={form.email} onChange={update("email")} disabled={submitting} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 text-white outline-none focus:border-blue-300/70" /></label>
                  <label className="text-sm font-semibold text-slate-100 sm:col-span-2">Phone (optional)<input type="tel" value={form.phone} onChange={update("phone")} disabled={submitting} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 text-white outline-none focus:border-blue-300/70" /></label>
                  <label className="text-sm font-semibold text-slate-100 sm:col-span-2">Message<textarea rows={5} value={form.message} onChange={update("message")} disabled={submitting} className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-white outline-none focus:border-blue-300/70" /></label>
                </div>
                {(errors.name || errors.email || errors.message) && (
                  <div className="mt-4 space-y-1 text-sm text-red-200">
                    {errors.name && <p>{errors.name}</p>}
                    {errors.email && <p>{errors.email}</p>}
                    {errors.message && <p>{errors.message}</p>}
                  </div>
                )}
                <button type="submit" disabled={submitting} className="btn-primary mt-6">
                  {submitting ? <><LoaderCircle className="animate-spin" size={18} />Sending...</> : <>Send Message <ArrowRight size={18} /></>}
                </button>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <FaqSection />
    </main>
  );
}
