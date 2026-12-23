"use client";

import Link from "next/link";
import { BriefcaseBusiness, FileText, MessagesSquare, Target } from "lucide-react";
import DashboardLayout from "../component/DashboardLayout";

export default function CareerServicesPage() {
  const services = [
    { title: "Resume Review", description: "Get expert feedback on your resume.", icon: FileText },
    { title: "Interview Preparation", description: "Practice with mock interviews.", icon: MessagesSquare },
    { title: "Career Planning", description: "Build a clear career roadmap.", icon: Target },
  ];

  return (
    <DashboardLayout role="user">
      <div className="mx-auto max-w-5xl">
        <p className="mb-1 text-sm font-medium text-[#5673c4]">CAREER SUPPORT</p>
        <h1 className="text-3xl font-bold text-slate-900">Career Services</h1>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef1ff] text-[#5673c4]">
                  <Icon size={23} />
                </div>
                <h2 className="mt-5 font-bold text-slate-900">{service.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <BriefcaseBusiness className="text-[#5673c4]" size={28} />
            <div>
              <h2 className="font-bold text-slate-900">Need career guidance?</h2>
              <p className="text-sm text-slate-500">Contact our support team for assistance.</p>
            </div>
          </div>
          <Link href="/dashboard/support" className="rounded-xl bg-[#5673c4] px-5 py-3 text-sm font-semibold text-white no-underline">
            Request help
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
