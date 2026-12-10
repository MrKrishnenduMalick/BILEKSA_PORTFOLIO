import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { PROJECTS, SOLUTION_SHOWCASES } from "@/data/projects";
import { EstaraPreviewCard } from "@/components/EstaraPreviewCard";
import { AdamasDashboardShowcase } from "@/components/AdamasDashboardShowcase";

export const metadata: Metadata = {
  title: "Work — Real Projects & Practical Voice AI",
  description:
    "Explore ESTARA, Adamas AI, and BILEKSA's industry voice-agent solution blueprints across real estate, education, and service businesses.",
};

export default function WorkPage() {
  return (
    <div className="gold-glass-backdrop bg-white">
      {/* Opening Header */}
      <section className="relative border-b border-amber-900/10 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">
              <span>Our Work</span>
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
              REAL PROJECTS. PRACTICAL VOICE AI.
            </h1>
            <p className="text-base text-[#434960]">
              Explore how BILEKSA builds voice-agent experiences with live dashboards, strict
              guardrails, and clear lead-capture workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Projects */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className="premium-glass-card overflow-hidden rounded-[2.25rem] p-6 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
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

                  <ul className="space-y-2 text-sm text-[#121629]">
                    {project.actualFunctionality.slice(0, 4).map((fn) => (
                      <li key={fn} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{fn}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-[#6c738d]">{project.verifiedScopeNote}</p>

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
          ))}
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
                  <p className="mt-2 text-sm text-[#434960]">{sol.summary}</p>
                  <ul className="mt-4 space-y-1.5">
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
