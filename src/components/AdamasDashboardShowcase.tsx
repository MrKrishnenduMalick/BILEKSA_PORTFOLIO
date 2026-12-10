"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

type AdamasTab = "dashboard" | "counsellor" | "staff";

const PROGRAMMES = [
  { name: "B.Tech CSE (AI & ML)", count: 84, pct: 100 },
  { name: "B.Tech CSE (Data Science)", count: 62, pct: 74 },
  { name: "BBA (Hons.)", count: 48, pct: 57 },
  { name: "B.Sc Data Science", count: 39, pct: 46 },
  { name: "B.Pharm", count: 31, pct: 37 },
];

const RECENT_REQUESTS = [
  { ref: "TARA-284", tag: "B.Tech CSE · 72% PCM", stage: "Callback Booked", lang: "EN" },
  { ref: "TARA-281", tag: "Girls Hostel & Fee Schedule", stage: "Staff Assigned", lang: "Hinglish" },
  { ref: "TARA-277", tag: "Mechanical Lateral Entry 68%", stage: "Resolved", lang: "EN" },
];

export function AdamasDashboardShowcase() {
  const [tab, setTab] = useState<AdamasTab>("dashboard");

  return (
    <div className="premium-glass-card overflow-hidden rounded-3xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
          <span className="text-xs font-bold text-white">
            Adamas AI · Admissions Console
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
          {[
            { id: "dashboard" as const, label: "Admissions KPIs" },
            { id: "counsellor" as const, label: "AI Call (Tara)" },
            { id: "staff" as const, label: "Staff View" },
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

      {/* Shared Inter-Related Top KPI Strip across all tabs */}
      <div className="grid grid-cols-2 gap-2.5 border-b border-white/10 bg-black/20 px-4 py-3 sm:grid-cols-4">
        {[
          { label: "Conversations", val: "284", badge: "EN · HI · Hinglish", icon: MessageSquare, color: "text-violet-300" },
          { label: "Student Leads", val: "96", badge: "34% Consented", icon: Users, color: "text-sky-300" },
          { label: "Callbacks Booked", val: "44", badge: "Team Queue", icon: PhoneCall, color: "text-emerald-400" },
          { label: "Open Requests", val: "18", badge: "Active Today", icon: GraduationCap, color: "text-fuchsia-300" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="soft-card rounded-2xl p-3">
              <div className="flex items-center justify-between">
                <Icon className={`h-4 w-4 ${kpi.color}`} />
                <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-200 ring-1 ring-violet-400/25">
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

      {/* Tab 1: Admissions KPIs */}
      {tab === "dashboard" && (
        <div className="grid gap-4 p-4 lg:grid-cols-12">
          <div className="soft-card rounded-2xl p-4 lg:col-span-7 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
              <span>Top Programmes Asked</span>
              <span className="text-amber-300">2027–28 Rules</span>
            </div>
            {PROGRAMMES.map((prog) => (
              <div key={prog.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <span className="truncate pr-2">{prog.name}</span>
                  <span>{prog.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
                    style={{ width: `${prog.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="soft-card rounded-2xl p-3.5 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Live Request Queue
              </div>
              {RECENT_REQUESTS.map((req) => (
                <div
                  key={req.ref}
                  className="flex items-center justify-between gap-2 rounded-xl bg-white/8 px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{req.tag}</div>
                    <div className="text-[10px] text-slate-300">
                      {req.ref} · {req.lang}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[10px] font-bold text-violet-200 ring-1 ring-violet-400/30">
                    {req.stage}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-3 text-xs text-slate-100">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                <span>30 Vapi Tools · 2,096 Scenarios</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-200">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                <span>Verified fees, eligibility &amp; hostel safety</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Inter-Related Live Tara AI Call -> Captures TARA-284 */}
      {tab === "counsellor" && (
        <div className="grid gap-4 p-4 sm:grid-cols-12">
          <div className="space-y-2.5 sm:col-span-7">
            <div className="soft-card rounded-xl p-3 text-xs text-slate-200">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold text-white">
                  <PhoneCall className="h-3.5 w-3.5 text-violet-300" />
                  <span>Tara · Admissions AI</span>
                </span>
                <span className="text-[10px] font-semibold text-amber-200">
                  Live Ref: TARA-284
                </span>
              </div>
              <p className="mt-1">
                &ldquo;Share your Class 12 marks and stream—I&apos;ll verify eligibility and 2027–28
                scholarships.&rdquo;
              </p>
            </div>
            <div className="ml-6 rounded-xl bg-violet-600 p-3 text-xs text-white">
              &ldquo;Class 12 PCM, 72%. Eligible for B.Tech CSE (AI &amp; ML)? Book a call.&rdquo;
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-3 text-xs font-semibold text-emerald-200">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span>Eligible (2027–28 Rules)</span>
              <ArrowRight className="h-3.5 w-3.5" />
              <span>Callback TARA-284 Queued</span>
            </div>
          </div>

          <div className="soft-card rounded-xl p-3.5 sm:col-span-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Captured Student Card · TARA-284
            </div>
            <dl className="mt-2.5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-1 text-slate-300">
                  <BookOpen className="h-3 w-3" /> Programme
                </dt>
                <dd className="font-bold text-white">B.Tech CSE (AI &amp; ML)</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-1 text-slate-300">
                  <UserCheck className="h-3 w-3" /> Score
                </dt>
                <dd className="font-bold text-white">72% PCM · Eligible</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Consent</dt>
                <dd className="font-bold text-sky-300">Verified · Lead #96</dd>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-2">
                <dt className="text-slate-300">Queue Stage</dt>
                <dd className="inline-flex items-center gap-1 font-bold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Callback Booked
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Tab 3: Inter-Related Staff View matching exact 284 / 96 / 44 / 18 figures */}
      {tab === "staff" && (
        <div className="grid gap-4 p-4 sm:grid-cols-2">
          <div className="soft-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
              <span>Admissions Team Pipeline</span>
              <span className="text-amber-300">18 Open · 44 Callbacks</span>
            </div>
            {[
              { label: "Total Conversations Handled", count: 284, pct: 100 },
              { label: "Consented Student Leads", count: 96, pct: 34 },
              { label: "Callbacks Scheduled (incl. TARA-284)", count: 44, pct: 16 },
              { label: "Open Requests Waiting Staff", count: 18, pct: 7 },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <span>{row.label}</span>
                  <span>{row.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="soft-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-300">
              <span>Decision Stages &amp; Topics</span>
              <span className="text-emerald-300">96 Leads</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: "Comparing Options", val: "112" },
                { label: "Checking Fees", val: "78" },
                { label: "Hostel & Campus", val: "50" },
                { label: "Callback Booked", val: "44" },
              ].map((st) => (
                <div
                  key={st.label}
                  className="rounded-xl border border-white/10 bg-white/8 px-3 py-2"
                >
                  <div className="text-[10px] text-slate-300">{st.label}</div>
                  <div className="mt-0.5 text-sm font-extrabold text-white">{st.val}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "AI & ML · 84",
                "Data Science · 62",
                "Management · 48",
                "Statistics · 39",
                "Pharmacy · 31",
              ].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-amber-300/30 bg-white/8 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
