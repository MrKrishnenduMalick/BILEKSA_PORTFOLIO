import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { EstaraPreviewCard } from "@/components/EstaraPreviewCard";
import { AdamasDashboardShowcase } from "@/components/AdamasDashboardShowcase";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} — ${project.subtitle}`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="gold-glass-backdrop bg-white">
      {/* Header */}
      <section className="border-b border-amber-900/10 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#434960] hover:text-[#121629] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Work</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-blue-700 ring-1 ring-slate-900/8">
              {project.statusLabel}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6c738d]">
              {project.industry}
            </span>
          </div>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-1.5 text-lg font-semibold text-blue-700">
            {project.subtitle}
          </p>
          <p className="mt-4 text-base text-[#434960]">{project.overview}</p>
        </div>
      </section>

      {/* Main Detail Body */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Interactive Dashboard Preview */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#121629]">
              Live Console &amp; Lead Dashboard Preview
            </h2>
            {project.slug === "estara" ? (
              <EstaraPreviewCard />
            ) : (
              <AdamasDashboardShowcase />
            )}
          </div>

          {/* Problem vs Solution */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="premium-glass-card rounded-3xl p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-700">
                <ShieldAlert className="h-4 w-4" />
                <span>Business Problem</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#434960]">
                {project.businessProblem.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="premium-glass-card rounded-3xl p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>BILEKSA Solution</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#434960]">
                {project.solution.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Workflow */}
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700">
              <Workflow className="h-4 w-4" />
              <span>Operational Workflow</span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.workflow.map((w) => (
                <div key={w.step} className="premium-glass-card rounded-2xl p-5">
                  <span className="text-base font-extrabold bileksa-gradient-text">
                    {w.step}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#121629]">{w.title}</h3>
                  <p className="mt-1 text-xs text-[#434960]">{w.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture */}
          <div className="premium-glass-card rounded-3xl p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#434960]">
              <Cpu className="h-4 w-4 text-blue-600" />
              <span>Architecture &amp; Scope</span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {project.architecture.map((arch) => (
                <div
                  key={arch.layer}
                  className="rounded-2xl border border-slate-900/8 bg-white/90 p-4"
                >
                  <div className="text-sm font-bold text-[#121629]">{arch.layer}</div>
                  <p className="mt-1.5 text-xs text-[#434960]">{arch.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-[#6c738d]">{project.verifiedScopeNote}</p>
          </div>

          {/* CTA */}
          <div className="premium-glass-card flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#121629]">
                Want a private walkthrough of {project.name}?
              </h2>
              <p className="mt-1 text-sm text-[#434960]">
                Book a live session tailored to your call volume.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bileksa-gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <span>Book a Private AI Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
