"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Users,
} from "lucide-react";

type AdamasTab = "dashboard" | "counsellor" | "capture";

const PROGRAMMES = [
  { name: "B.Tech CSE (AI & Machine Learning)", count: 84, pct: 100 },
  { name: "B.Tech CSE (Data Science)", count: 62, pct: 74 },
  { name: "BBA (Hons.) & Management", count: 48, pct: 57 },
  { name: "B.Sc Applied Statistics & Data Science", count: 39, pct: 46 },
  { name: "B.Pharm & Allied Sciences", count: 31, pct: 37 },
];

const RECENT_REQUESTS = [
  { ref: "TARA-284", topic: "B.Tech CSE Eligibility & Scholarship", stage: "Callback Booked", lang: "EN" },
  { ref: "TARA-281", topic: "Girls Hostel Safety & Fee Schedule", stage: "Staff Assigned", lang: "Hinglish" },
  { ref: "TARA-277", topic: "Lateral Entry Mechanical 68%", stage: "Resolved", lang: "EN" },
];

export function AdamasDashboardShowcase() {
  const [tab, setTab] = useState<AdamasTab>("dashboard");

  return (
    <div className="premium-glass-card overflow-hidden rounded-3xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/10 bg-white/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
          <span className="text-xs font-bold text-[#121629]">
            Adamas AI · Admissions Console
          </span>
          <span className="rounded-full bg-[#F8F7FC] px-2.5 py-0.5 text-[10px] font-semibold text-violet-800 ring-1 ring-violet-200/80">
            Prototype Scenario Preview
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[#F8F7FC] p-0.5">
          {[
            { id: "dashboard" as const, label: "Admissions Data" },
            { id: "counsellor" as const, label: "Talk to Tara UI" },
            { id: "capture" as const, label: "Staff View" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                tab === t.id
                  ? "bg-white text-[#121629] shadow-xs"
                  : "text-[#6c738d] hover:text-[#121629]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "dashboard" && (
        <div className="space-y-4 p-4">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: "Conversations", val: "284", sub: "Test suite / demo", icon: MessageSquare },
              { label: "Consented Leads", val: "96", sub: "33.8% capture", icon: Users },
              { label: "Callbacks Booked", val: "44", sub: "Admission team", icon: PhoneCall },
              { label: "Open Requests", val: "18", sub: "Queue active", icon: GraduationCap },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-amber-900/10 bg-white/90 p-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#6c738d]">
                    <span>{kpi.label}</span>
                    <Icon className="h-3.5 w-3.5 text-violet-600" />
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-[#121629]">
                    {kpi.val}
                  </div>
                  <div className="text-[10px] text-[#6c738d]">{kpi.sub}</div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Programmes Considered */}
            <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-4 lg:col-span-7 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                <span>Programmes Students Consider</span>
                <span className="text-violet-700">2027–28 Schedule</span>
              </div>
              {PROGRAMMES.map((prog) => (
                <div key={prog.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#121629]">
                    <span className="truncate pr-2">{prog.name}</span>
                    <span className="font-bold">{prog.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
                      style={{ width: `${prog.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Admissions Queue & Safety */}
            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-3.5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                  Admission Queue (TARA Refs)
                </div>
                {RECENT_REQUESTS.map((req) => (
                  <div
                    key={req.ref}
                    className="rounded-xl bg-[#F8F7FC] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-[#121629]">
                      <span>{req.ref}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-violet-700 ring-1 ring-violet-200/70">
                        {req.stage}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between text-[11px] text-[#434960]">
                      <span className="truncate">{req.topic}</span>
                      <span className="ml-2 shrink-0 text-[10px] text-[#6c738d]">
                        {req.lang}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-3 text-xs text-[#121629]">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Privacy-Safe Wellbeing &amp; 30 Vapi Tools</span>
                </div>
                <p className="mt-1 text-[11px] text-[#434960] flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                  <span>2,096 evaluation scenarios · 552 backend tests</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "counsellor" && (
        <div className="p-4">
          <div className="overflow-hidden rounded-2xl border border-slate-900/8 bg-white">
            <Image
              src="/images/adamas-home.png"
              alt="Adamas AI Tara public admissions counsellor screen"
              width={1280}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}

      {tab === "capture" && (
        <div className="p-4">
          <div className="overflow-hidden rounded-2xl border border-slate-900/8 bg-white">
            <Image
              src="/images/adamas-dashboard.png"
              alt="Adamas AI admissions team dashboard screenshot"
              width={1280}
              height={960}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
