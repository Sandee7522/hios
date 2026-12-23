"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Headphones, Mail, MessageCircle, Send } from "lucide-react";
import DashboardLayout from "../component/DashboardLayout";
import { getUserProfile } from "../utils/auth";

export default function StudentSupportPage() {
  const profile = getUserProfile();
  const [form, setForm] = useState({
    name: profile?.name || "",
    email: profile?.email || "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const submitSupport = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to send your message.");
      setStatus("success");
      setForm((current) => ({ ...current, phone: "", message: "" }));
    } catch (error) {
      setStatus(error.message || "Unable to send your message.");
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <DashboardLayout role="user">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="mb-1 text-sm font-medium text-[#5673c4]">HELP CENTER</p>
          <h1 className="text-3xl font-bold text-slate-900">Support</h1>
          <p className="mt-2 text-slate-500">Get help with courses, payments, or your account.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef1ff] text-[#5673c4]">
                <Headphones size={22} />
              </div>
              <h2 className="font-bold text-slate-900">Student support</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Our team can help you resolve course and learning issues.</p>
            </div>
            <a href="mailto:velhusupport@gmail.com" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-slate-700 no-underline shadow-sm">
              <Mail size={20} className="text-[#5673c4]" />
              <div>
                <p className="text-xs text-slate-400">Email us</p>
                <p className="text-sm font-semibold">velhusupport@gmail.com</p>
              </div>
            </a>
          </div>

          <form onSubmit={submitSupport} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <MessageCircle className="text-[#5673c4]" size={22} />
              <h2 className="text-lg font-bold text-slate-900">Send a support request</h2>
            </div>

            {status === "success" && (
              <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                Your message has been sent successfully.
              </div>
            )}
            {status && status !== "success" && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {status}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Name
                <input
                  required
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-slate-900 outline-none focus:border-[#5673c4]"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-slate-900 outline-none focus:border-[#5673c4]"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-medium text-slate-700">
              Phone
              <input
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-slate-900 outline-none focus:border-[#5673c4]"
              />
            </label>
            <label className="mt-4 block text-sm font-medium text-slate-700">
              Message
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-3 py-3 text-slate-900 outline-none focus:border-[#5673c4]"
                placeholder="Describe your issue..."
              />
            </label>
            <button type="submit" disabled={loading} className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#5673c4] px-5 text-sm font-semibold text-white disabled:opacity-60">
              <Send size={17} />
              {loading ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
