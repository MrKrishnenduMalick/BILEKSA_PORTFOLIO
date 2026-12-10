"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

type AdamasTab = "dashboard" | "counsellor" | "capture";

const PROGRAMMES = [
  { name: "B.Tech CSE (AI & ML)", count: 84, pct: 100 },
  { name: "B.Tech CSE (Data Science)", count: 62, pct: 74 },
  { name: "BBA (Hons.)", count: 48, pct: 57 },
  { name: "B.Sc Data Science", count: 39, pct: 46 },
  { name: "B.Pharm", count: 31, pct: 37 },
];

const RECENT_REQUESTS = [
  { ref: "TARA-284", tag: "B.Tech Eligibility", stage: "Callback Booked", lang: "EN" },
  { ref: "TARA-281", tag: "Hostel & Fees", stage: "Staff Assigned", lang: "Hinglish" },
  { ref: "TARA-277", tag: "Lateral Entry 68%", stage: "Resolved", lang: "EN" },
];

export function AdamasDashboardShowcase() {
  const [tab, setTab] = useState<AdamasTab>("dashboard");

  return (
    <div className="premium-glass-card overflow-hidden rounded-3xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/10 bg-white/70 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
          <span className="text-xs font-bold text-[#121629]">
            Adamas AI · Admissions Console
          </span>
          <span className="rounded-full bg-[#F8F7FC] px-2.5 py-0.5 text-[10px] font-semibold text-violet-800 ring-1 ring-violet-200/80">
            Prototype Data
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[#F8F7FC] p-0.5">
          {[
            { id: "dashboard" as const, label: "Admissions KPIs" },
            { id: "counsellor" as const, label: "Tara UI" },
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
          {/* Instant-Read KPI Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: "Conversations", val: "284", badge: "EN · HI · Hinglish", icon: MessageSquare, color: "text-violet-600" },
              { label: "Student Leads", val: "96", badge: "34% Consented", icon: Users, color: "text-blue-600" },
              { label: "Callbacks Booked", val: "44", badge: "Team Queue", icon: PhoneCall, color: "text-emerald-600" },
              { label: "Open Requests", val: "18", badge: "Active Today", icon: GraduationCap, color: "text-fuchsia-600" },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-white/85 bg-white/80 p-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`h-4 w-4 ${kpi.color}`} />
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F8F7FC] px-2 py-0.5 text-[10px] font-bold text-violet-700">
                      <TrendingUp className="h-2.5 w-2.5" />
                      {kpi.badge}
                    </span>
                  </div>
                  <div className="mt-2 text-xl font-extrabold tracking-tight text-[#121629]">
                    {kpi.val}
                  </div>
                  <div className="text-[11px] font-medium text-[#6c738d]">{kpi.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Programmes Considered */}
            <div className="rounded-2xl border border-white/90 bg-white/85 p-4 lg:col-span-7 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                <span>Top Programmes Asked</span>
                <span className="text-violet-700">2027–28 Rules</span>
              </div>
              {PROGRAMMES.map((prog) => (
                <div key={prog.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-[#121629]">
                    <span className="truncate pr-2">{prog.name}</span>
                    <span>{prog.count}</span>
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

            {/* Admissions Queue & Visual Ratio */}
            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-2xl border border-white/90 bg-white/85 p-3.5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                  Live Request Queue
                </div>
                {RECENT_REQUESTS.map((req) => (
                  <div
                    key={req.ref}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#F8F7FC] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#121629] truncate">{req.tag}</div>
                      <div className="text-[10px] text-[#6c738d]">
                        {req.ref} · {req.lang}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-violet-700 ring-1 ring-violet-200/70">
                      {req.stage}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-3 text-xs text-[#121629]">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <ShieldCheck className="h-4 w-4" />
                  <span>30 Vapi Tools · 2,096 Scenarios</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#434960]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Verified fees, eligibility &amp; hostel safety</span>
                </div>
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
