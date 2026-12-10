"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Home,
  MapPin,
  PhoneCall,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

type Tab = "overview" | "analytics" | "chat";

const SAMPLE_LEADS = [
  { ref: "EST-409", tag: "3 BHK · Kolkata", price: "₹1.15 Cr", slot: "Sat 11 AM", score: 92, temp: "HOT" },
  { ref: "EST-406", tag: "2 BHK · Dubai Marina", price: "AED 1.65M", slot: "Callback OK", score: 87, temp: "HOT" },
  { ref: "EST-402", tag: "4 BHK · Bengaluru", price: "₹2.40 Cr", slot: "Shortlisted", score: 79, temp: "WARM" },
  { ref: "EST-398", tag: "2 BHK · London", price: "£640k", slot: "Follow-up", score: 74, temp: "WARM" },
];

const DAILY_LEADS = [8, 11, 9, 14, 12, 16, 10, 13, 15, 18, 14, 19, 17, 21];

export function EstaraPreviewCard() {
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <div className="premium-glass-card overflow-hidden rounded-3xl">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bileksa-gradient-bg" />
          <span className="text-xs font-bold text-white">
            ESTARA · Lead &amp; Visit Console
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
          {[
            { id: "overview" as const, label: "Live Leads" },
            { id: "analytics" as const, label: "Funnel" },
            { id: "chat" as const, label: "AI Call" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                tab === t.id
                  ? "bg-white text-[#111528] shadow-xs"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-2.5 border-b border-white/10 bg-black/20 px-4 py-3 sm:grid-cols-4">
        {[
          { label: "Calls Answered", val: "214", badge: "100% 24/7", icon: PhoneCall, color: "text-sky-300" },
          { label: "Leads Captured", val: "142", badge: "66% Qualified", icon: Users, color: "text-indigo-300" },
          { label: "Hot Buyers", val: "48", badge: "Score 80+", icon: Flame, color: "text-orange-400" },
          { label: "Visits Booked", val: "38", badge: "Ready Slots", icon: CalendarCheck, color: "text-emerald-400" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="soft-card rounded-2xl p-3"
            >
              <div className="flex items-center justify-between">
                <Icon className={`h-4 w-4 ${kpi.color}`} />
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/25">
                  <TrendingUp className="h-2.5 w-2.5" />
                  {kpi.badge}
                </span>
              </div>
              <div className="mt-2 text-xl font-extrabold tracking-tight text-white">
                {kpi.val}
              </div>
              <div className="text-[11px] font-medium text-slate-300">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      <div className="p-4">
        {tab === "overview" && (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
                <span>Incoming Qualified Leads</span>
                <span className="text-amber-300">1,182 Listings</span>
              </div>
              {SAMPLE_LEADS.map((lead) => (
                <div
                  key={lead.ref}
                  className="soft-card flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        lead.temp === "HOT" ? "bg-orange-400" : "bg-amber-300"
                      }`}
                    />
                    <div>
                      <div className="text-xs font-bold text-white">
                        {lead.tag}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                        <span className="font-semibold text-white">{lead.price}</span>
                        <span>·</span>
                        <span>{lead.slot}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {lead.score}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        lead.temp === "HOT"
                          ? "bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/35"
                          : "bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/35"
                      }`}
                    >
                      {lead.temp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="soft-card rounded-2xl p-3.5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  <span>Daily Leads Captured</span>
                  <span className="inline-flex items-center gap-1 text-sky-300 font-bold">
                    <BarChart3 className="h-3.5 w-3.5" /> Peak 21/day
                  </span>
                </div>
                <div className="mt-3 flex h-20 items-end gap-1.5">
                  {DAILY_LEADS.map((val, i) => (
                    <div
                      key={i}
                      title={`Day ${i + 1}: ${val} leads`}
                      className="flex-1 rounded-t-md bileksa-gradient-bg"
                      style={{ height: `${Math.round((val / 21) * 100)}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="soft-card rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  <span>Buyer Temperature</span>
                  <span className="text-white">142 Total</span>
                </div>
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="bg-orange-400" style={{ width: "34%" }} title="Hot 34%" />
                  <div className="bg-amber-300" style={{ width: "48%" }} title="Warm 48%" />
                  <div className="bg-sky-400" style={{ width: "18%" }} title="Cold 18%" />
                </div>
                <div className="flex justify-between text-[10px] font-semibold text-slate-200">
                  <span>● 34% Hot</span>
                  <span>● 48% Warm</span>
                  <span>● 18% Cold</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "analytics" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="soft-card rounded-2xl p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Call → Visit Funnel
              </div>
              {[
                { label: "Calls Answered", count: 214, pct: 100 },
                { label: "Budget Qualified", count: 142, pct: 66 },
                { label: "Matched Homes", count: 96, pct: 45 },
                { label: "Visits Requested", count: 38, pct: 18 },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-white">
                    <span>{row.label}</span>
                    <span>{row.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bileksa-gradient-bg"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="soft-card rounded-2xl p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Top Doubts Handled
              </div>
              {[
                { label: "Budget Limit", count: 44, pct: 82 },
                { label: "Possession Date", count: 29, pct: 55 },
                { label: "Location Distance", count: 21, pct: 40 },
                { label: "Family Sign-off", count: 17, pct: 32 },
              ].map((obj) => (
                <div key={obj.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-white">
                    <span>{obj.label}</span>
                    <span>{obj.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-amber-300"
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
              <div className="soft-card rounded-xl p-3 text-xs text-slate-200">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-bold text-white">
                    <PhoneCall className="h-3.5 w-3.5 text-sky-300" />
                    <span>Priya · ESTARA AI</span>
                  </span>
                  <span className="text-[10px] font-semibold text-amber-200">
                    Live Ref: EST-409
                  </span>
                </div>
                <p className="mt-1">
                  &ldquo;Share your city, size, and budget—I&apos;ll match verified homes.&rdquo;
                </p>
              </div>
              <div className="ml-6 rounded-xl bg-blue-600 p-3 text-xs text-white">
                &ldquo;3 BHK in Kolkata under 1.15 Cr, ready to move.&rdquo;
              </div>
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-3 text-xs font-semibold text-emerald-200">
                <ShieldCheck className="h-4 w-4 text-emerald-300" />
                <span>3 Verified Matches</span>
                <ArrowRight className="h-3.5 w-3.5" />
                <span>EST-409 · Sat 11 AM Visit</span>
              </div>
            </div>

            <div className="soft-card rounded-xl p-3.5 sm:col-span-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Captured Buyer Card · EST-409
              </div>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-1 text-slate-300">
                    <MapPin className="h-3 w-3" /> City
                  </dt>
                  <dd className="font-bold text-white">Kolkata</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-1 text-slate-300">
                    <Home className="h-3 w-3" /> Unit
                  </dt>
                  <dd className="font-bold text-white">3 BHK · Ready</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">Budget</dt>
                  <dd className="font-bold text-white">₹1.15 Cr · Score 92</dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2">
                  <dt className="text-slate-300">Status</dt>
                  <dd className="inline-flex items-center gap-1 font-bold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Sat 11 AM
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
