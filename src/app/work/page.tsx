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
    <div className="gold-glass-backdrop">
      {/* Opening Header */}
      <section className="relative border-b border-amber-300/20 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-200">
              <span>Our Work</span>
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-5xl">
              REAL PROJECTS. PRACTICAL VOICE AI.
            </h1>
            <p className="text-base text-slate-200 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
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
                      <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-amber-300/35">
                        {project.statusLabel}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        0{index + 1} · {project.industry}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-3xl font-extrabold tracking-tight text-white">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-sky-300">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Visual Micro-Stats */}
                    <div className="grid grid-cols-1 gap-2">
                      {highlights.map((h) => (
                        <div
                          key={h.label}
                          className="soft-card flex items-center justify-between rounded-2xl px-4 py-2.5 text-xs"
                        >
                          <span className="font-medium text-slate-300">{h.label}</span>
                          <span className="font-bold text-white">{h.value}</span>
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
                        className="soft-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white hover:border-amber-300/50"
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
        className="relative py-16 sm:py-20"
      >
        <div className="gold-strip-line absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                <Layers className="h-4 w-4" />
                <span>Solution Showcases</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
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
                    <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-amber-300/35">
                      {sol.statusLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-300">
                      {sol.industry}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">{sol.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {sol.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 text-xs font-medium text-slate-200"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bileksa-gradient-bg" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-medium text-slate-300">
                    {sol.outcome}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-amber-200 hover:text-white"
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
