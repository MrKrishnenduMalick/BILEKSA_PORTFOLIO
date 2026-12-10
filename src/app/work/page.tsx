import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { PROJECTS, SOLUTION_SHOWCASES } from "@/data/projects";
import { EstaraPreviewCard } from "@/components/EstaraPreviewCard";

export const metadata: Metadata = {
  title: "Work — Real Projects & Practical Voice AI",
  description:
    "Explore ESTARA, Adamas AI, and BILEKSA's industry voice-agent solution blueprints across real estate, education, and service businesses.",
};

export default function WorkPage() {
  return (
    <div className="bg-white">
      {/* Opening Header */}
      <section className="relative overflow-hidden border-b border-slate-900/6 bg-gradient-to-b from-[#F5F9FF] via-[#F8F7FC]/60 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700 ring-1 ring-slate-900/8">
              <span>Our Work</span>
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl lg:text-6xl">
              REAL PROJECTS. PRACTICAL VOICE AI.
            </h1>
            <p className="text-lg leading-relaxed text-[#434960]">
              Explore how BILEKSA approaches business communication through intelligent
              voice-agent experiences—built with deterministic guardrails, clear workflows, and
              honest boundaries.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Project Presentations */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className={`overflow-hidden rounded-[2.25rem] border border-slate-900/8 ${project.pastelSurface} p-6 sm:p-12 shadow-sm`}
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-blue-700 ring-1 ring-slate-900/8">
                      {project.statusLabel}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6c738d]">
                      0{index + 1} · {project.industry}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#121629] sm:text-4xl">
                      {project.name}
                    </h2>
                    <p className="mt-1.5 text-base font-semibold text-blue-700">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#434960]">
                    {project.overview}
                  </p>

                  <div className="rounded-2xl border border-slate-900/8 bg-white p-5 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#6c738d]">
                      Actual Available Functionality
                    </div>
                    <ul className="space-y-2.5 text-sm text-[#121629]">
                      {project.actualFunctionality.map((fn) => (
                        <li key={fn} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{fn}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs leading-relaxed text-[#6c738d]">
                    {project.verifiedScopeNote}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bileksa-gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                    >
                      <span>View Full Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-5 py-3 text-sm font-semibold text-[#121629] hover:border-blue-300"
                    >
                      <span>Request Demo</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  {project.slug === "estara" ? (
                    <>
                      <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-900/8 bg-white">
                        <Image
                          src={project.heroImage}
                          alt={`${project.name} architectural showcase`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover"
                        />
                      </div>
                      <EstaraPreviewCard />
                    </>
                  ) : (
                    <>
                      <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
                        <Image
                          src={project.heroImage}
                          alt="Adamas AI Tara public admissions counsellor screen"
                          width={1280}
                          height={800}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                      {project.secondaryImage && (
                        <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
                          <Image
                            src={project.secondaryImage}
                            alt="Adamas AI admissions team dashboard screen"
                            width={1280}
                            height={960}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      )}
                    </>
                  )}

                  {/* Workflow Steps */}
                  <div className="rounded-2xl border border-slate-900/8 bg-white p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#6c738d]">
                      Voice &amp; Decision Workflow
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {project.workflow.map((w) => (
                        <div
                          key={w.step}
                          className="rounded-xl bg-[#F8F7FC] p-3.5 border border-slate-900/5"
                        >
                          <div className="text-[11px] font-bold bileksa-gradient-text">
                            STEP {w.step}
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-[#121629]">
                            {w.title}
                          </div>
                          <p className="mt-1 text-xs text-[#434960]">{w.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Solution Showcases */}
      <section
        id="solutions"
        className="border-t border-slate-900/6 bg-[#F8F7FC]/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <Layers className="h-4 w-4" />
              <span>Solution Showcases</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121629] sm:text-4xl">
              Focused voice-agent concepts for core business operations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#434960]">
              Each blueprint below outlines how BILEKSA structures call handling, lead capture,
              and scheduling for specific operational roles.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SOLUTION_SHOWCASES.map((sol) => (
              <div
                key={sol.id}
                className="soft-card flex flex-col justify-between rounded-3xl p-8 transition-all hover:-translate-y-1"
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
                  <h3 className="mt-5 text-2xl font-bold text-[#121629]">{sol.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#434960]">
                    {sol.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {sol.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#121629]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bileksa-gradient-bg" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-900/8 pt-5">
                  <span className="text-xs font-medium text-[#6c738d] max-w-xs">
                    {sol.outcome}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-700"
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
