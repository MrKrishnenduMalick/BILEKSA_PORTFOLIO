import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS, SOLUTION_SHOWCASES } from "@/data/projects";
import { EstaraPreviewCard } from "@/components/EstaraPreviewCard";
import { AdamasDashboardShowcase } from "@/components/AdamasDashboardShowcase";

export const metadata: Metadata = {
  title: "Work — Real Projects & Practical Voice AI",
  description:
    "Explore ESTARA, Adamas AI, and BILEKSA's industry voice-agent solution blueprints across real estate, education, and service businesses.",
};

const QUICK_HIGHLIGHTS: Record<string, { label: string; value: string }[]> = {
  estara: [
    { label: "Listings", value: "1,182 Verified" },
    { label: "Languages", value: "EN · HI · Hinglish · BN" },
    { label: "Booking", value: "Site Visit Requests" },
  ],
  "adamas-ai": [
    { label: "Voice Tools", value: "30 Backend Tools" },
    { label: "Languages", value: "EN · HI · Hinglish" },
    { label: "Test Suite", value: "2,096 Scenarios" },
  ],
};

export default function WorkPage() {
  return (
    <div className="gold-glass-backdrop bg-white">
      {/* Opening Header */}
      <section className="relative border-b border-amber-900/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">
              <span>Our Work</span>
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
              REAL PROJECTS. PRACTICAL VOICE AI.
            </h1>
            <p className="text-base text-[#434960]">
              Visual voice-agent consoles built for instant buyer qualification, student support,
              and booked appointments.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Projects */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {PROJECTS.map((project, index) => {
            const highlights = QUICK_HIGHLIGHTS[project.slug] || [];
            return (
              <article
                key={project.slug}
                className="premium-glass-card overflow-hidden rounded-[2.25rem] p-6 sm:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-slate-900/8">
                        {project.statusLabel}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6c738d]">
                        0{index + 1} · {project.industry}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-3xl font-extrabold tracking-tight text-[#121629]">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-blue-700">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Visual Micro-Stats instead of heavy paragraph bullets */}
                    <div className="grid grid-cols-1 gap-2">
                      {highlights.map((h) => (
                        <div
                          key={h.label}
                          className="flex items-center justify-between rounded-2xl border border-white/90 bg-white/80 px-4 py-2.5 text-xs"
                        >
                          <span className="font-medium text-[#6c738d]">{h.label}</span>
                          <span className="font-bold text-[#121629]">{h.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bileksa-gradient-bg px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="premium-glass-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#121629]"
                      >
                        <span>Request Demo</span>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    {project.slug === "estara" ? (
                      <EstaraPreviewCard />
                    ) : (
                      <AdamasDashboardShowcase />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Solution Showcases */}
      <section
        id="solutions"
        className="relative bg-white/75 py-16 sm:py-20"
      >
        <div className="gold-strip-line absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                <Layers className="h-4 w-4" />
                <span>Solution Showcases</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#121629]">
                Industry voice-agent blueprints
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SOLUTION_SHOWCASES.map((sol) => (
              <div
                key={sol.id}
                className="premium-glass-card flex flex-col justify-between rounded-3xl p-7 transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F5F9FF] px-3 py-1 text-xs font-bold text-blue-700">
                      {sol.statusLabel}
                    </span>
                    <span className="text-xs font-semibold text-[#6c738d]">
                      {sol.industry}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#121629]">{sol.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {sol.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 text-xs font-medium text-[#121629]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bileksa-gradient-bg" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-900/8 pt-4">
                  <span className="text-xs font-medium text-[#6c738d]">
                    {sol.outcome}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 hover:text-violet-700"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
