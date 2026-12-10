"use client";

import { useState } from "react";
import {
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Home,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Users,
} from "lucide-react";

type Tab = "pipeline" | "analytics" | "chat";

const SAMPLE_LEADS = [
  {
    ref: "EST-409",
    need: "3 BHK Ready · Kolkata",
    budget: "₹1.15 Cr (Strict)",
    score: 92,
    temp: "HOT",
    stage: "Visit Requested · Sat 11:00 AM",
  },
  {
    ref: "EST-406",
    need: "2 BHK Marina View · Dubai",
    budget: "AED 1.65M",
    score: 87,
    temp: "HOT",
    stage: "Callback Confirmed",
  },
  {
    ref: "EST-402",
    need: "4 BHK Villa · Bengaluru",
    budget: "₹2.40 Cr (Flex 10%)",
    score: 79,
    temp: "WARM",
    stage: "Shortlist Shared",
  },
  {
    ref: "EST-398",
    need: "2 BHK Investment · London",
    budget: "£640k",
    score: 74,
    temp: "WARM",
    stage: "Follow-up Scheduled",
  },
];

const DAILY_LEADS = [8, 11, 9, 14, 12, 16, 10, 13, 15, 18, 14, 19, 17, 21];

const FUNNEL_ROWS = [
  { label: "Incoming Voice & Chat Enquiries", count: 214, pct: 100 },
  { label: "Requirements & Budget Qualified", count: 142, pct: 66 },
  { label: "Verified Property Shortlisted", count: 96, pct: 45 },
  { label: "Site Visits Requested", count: 38, pct: 18 },
];

export function EstaraPreviewCard() {
  const [tab, setTab] = useState<Tab>("pipeline");

  return (
    <div className="premium-glass-card overflow-hidden rounded-3xl">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/10 bg-white/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bileksa-gradient-bg" />
          <span className="text-xs font-bold text-[#121629]">
            ESTARA Staff Console
          </span>
          <span className="rounded-full bg-[#FFFAF5] px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-amber-200/80">
            Demo Dataset Preview
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[#F5F9FF] p-0.5">
          {[
            { id: "pipeline" as const, label: "Leads (142)" },
            { id: "analytics" as const, label: "Analytics" },
            { id: "chat" as const, label: "Talk to Priya" },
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

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-2.5 border-b border-slate-900/6 bg-white/55 px-4 py-3 sm:grid-cols-4">
        {[
          { label: "Qualified Leads", val: "142", sub: "30-day sample", icon: Users },
          { label: "Hot Buyers", val: "48", sub: "Score ≥ 80", icon: Flame },
          { label: "Visits Requested", val: "38", sub: "Staff confirm", icon: CalendarCheck },
          { label: "Avg Call Time", val: "2m 18s", sub: "214 calls", icon: PhoneCall },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-amber-900/10 bg-white/90 p-3 shadow-2xs"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#6c738d]">
                <span>{kpi.label}</span>
                <Icon className="h-3.5 w-3.5 text-blue-600" />
              </div>
              <div className="mt-1 text-lg font-extrabold text-[#121629]">
                {kpi.val}
              </div>
              <div className="text-[10px] text-[#6c738d]">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-4">
        {tab === "pipeline" && (
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Hot & Warm Leads Feed */}
            <div className="space-y-2 lg:col-span-7">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                <span>Incoming Captured Leads</span>
                <span className="text-blue-700">1,182 Verified Listings</span>
              </div>
              {SAMPLE_LEADS.map((lead) => (
                <div
                  key={lead.ref}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-900/8 bg-white/90 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-[#6c738d]">
                        {lead.ref}
                      </span>
                      <span className="truncate text-xs font-bold text-[#121629]">
                        {lead.need}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#434960]">
                      {lead.budget} · {lead.stage}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="text-xs font-bold text-[#121629]">
                      {lead.score}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        lead.temp === "HOT"
                          ? "bg-orange-50 text-orange-700 ring-1 ring-orange-200"
                          : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                      }`}
                    >
                      {lead.temp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Daily Leads Chart + Objections */}
            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                  <span>Leads / Day (14d)</span>
                  <BarChart3 className="h-3.5 w-3.5 text-blue-600" />
                </div>
                <div className="mt-3 flex h-20 items-end gap-1.5">
                  {DAILY_LEADS.map((val, i) => (
                    <div
                      key={i}
                      title={`Day ${i + 1}: ${val} leads`}
                      className="flex-1 rounded-t-md bileksa-gradient-bg opacity-85"
                      style={{ height: `${Math.round((val / 21) * 100)}%` }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-[#6c738d]">
                  <span>Day 1</span>
                  <span>Peak 21/day</span>
                  <span>Today</span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-900/8 bg-[#FFFAF5]/90 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                  Language &amp; Fact Check
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["EN 61%", "HI 22%", "Hinglish 11%", "BN 6%"].map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#121629] ring-1 ring-slate-900/8"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "analytics" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                Lead Conversion Funnel (Demo)
              </div>
              {FUNNEL_ROWS.map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#121629]">
                    <span>{row.label}</span>
                    <span className="font-bold">{row.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bileksa-gradient-bg"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                Top Buyer Objections Logged
              </div>
              {[
                { label: "Price / Strict Budget", count: 44, pct: 82 },
                { label: "Possession Timeline", count: 29, pct: 55 },
                { label: "Distance / Hospital Proximity", count: 21, pct: 40 },
                { label: "Family Decision Approval", count: 17, pct: 32 },
              ].map((obj) => (
                <div key={obj.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#121629]">
                    <span>{obj.label}</span>
                    <span className="font-bold">{obj.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${obj.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "chat" && (
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="space-y-2.5 sm:col-span-7">
              <div className="rounded-xl bg-[#F8F7FC] p-3 text-xs text-[#434960]">
                <div className="flex items-center gap-1.5 font-semibold text-[#121629]">
                  <PhoneCall className="h-3.5 w-3.5 text-blue-600" />
                  <span>Priya (ESTARA Voice Agent)</span>
                </div>
                <p className="mt-1">
                  &ldquo;Tell me your city, property type, and budget—I&apos;ll match from verified
                  listings only.&rdquo;
                </p>
              </div>
              <div className="ml-6 rounded-xl bg-blue-600 p-3 text-xs text-white">
                &ldquo;Looking for a 3 BHK in Kolkata under 1.2 crore, ready to move.&rdquo;
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3 text-xs text-[#121629]">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verified Match · Visit Slot Ready</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-900/8 bg-[#FFFAF5]/90 p-3.5 sm:col-span-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6c738d]">
                Captured Buyer Profile
              </div>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-1 text-[#6c738d]">
                    <MapPin className="h-3 w-3" /> City
                  </dt>
                  <dd className="font-semibold text-[#121629]">Kolkata</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-1 text-[#6c738d]">
                    <Home className="h-3 w-3" /> Type
                  </dt>
                  <dd className="font-semibold text-[#121629]">3 BHK · Ready</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6c738d]">Budget</dt>
                  <dd className="font-semibold text-[#121629]">Strict ≤ ₹1.2 Cr</dd>
                </div>
                <div className="flex items-center justify-between border-t border-slate-900/8 pt-2">
                  <dt className="text-[#6c738d]">Status</dt>
                  <dd className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Visit Requested
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
