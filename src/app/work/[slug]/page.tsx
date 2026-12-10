import type { Metadata } from "next";
import Image from "next/image";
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
    <div className="bg-white">
      {/* Header */}
      <section
        className={`border-b border-slate-900/6 ${project.pastelSurface} py-16 sm:py-24`}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#434960] hover:text-[#121629] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Work</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-blue-700 ring-1 ring-slate-900/8">
              {project.statusLabel}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6c738d]">
              {project.industry}
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 text-xl font-semibold text-blue-700">
            {project.subtitle}
          </p>
          <p className="mt-5 text-base leading-relaxed text-[#434960] sm:text-lg">
            {project.overview}
          </p>

          <div className="mt-6 rounded-2xl border border-slate-900/8 bg-white/85 p-4 text-xs leading-relaxed text-[#434960]">
            <strong className="text-[#121629]">Project Status Note:</strong>{" "}
            {project.statusNote}
          </div>
        </div>
      </section>

      {/* Main Detail Body */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Screenshots & Visuals */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#121629]">
              Interface &amp; Experience Preview
            </h2>
            {project.slug === "estara" ? (
              <div className="space-y-6">
                <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-slate-900/8">
                  <Image
                    src={project.heroImage}
                    alt="Modern residential architecture in ESTARA"
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                </div>
                <EstaraPreviewCard />
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
                  <Image
                    src={project.heroImage}
                    alt="Adamas AI public Talk to Tara interface"
                    width={1280}
                    height={800}
                    className="w-full h-auto object-cover"
                  />
                </div>
                {project.secondaryImage && (
                  <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
                    <Image
                      src={project.secondaryImage}
                      alt="Adamas AI admissions staff dashboard"
                      width={1280}
                      height={960}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Business Problem vs Solution */}
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-900/8 bg-[#FFFAF5] p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-700">
                <ShieldAlert className="h-4 w-4" />
                <span>Business Problem</span>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#434960]">
                {project.businessProblem.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-900/8 bg-[#F5F9FF] p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>BILEKSA Solution</span>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#434960]">
                {project.solution.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actual Functionality */}
          <div className="soft-card rounded-3xl p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-[#121629]">
              Actual Functionality Implemented
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.actualFunctionality.map((fn) => (
                <div
                  key={fn}
                  className="flex items-start gap-3 rounded-2xl bg-[#F8F7FC] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-sm text-[#121629]">{fn}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Workflow */}
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700">
              <Workflow className="h-4 w-4" />
              <span>Operational Workflow</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#121629]">
              How a caller moves through {project.name}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {project.workflow.map((w) => (
                <div key={w.step} className="soft-card rounded-2xl p-6">
                  <span className="text-lg font-extrabold bileksa-gradient-text">
                    {w.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#121629]">{w.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#434960]">
                    {w.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture */}
          <div className="rounded-3xl border border-slate-900/8 bg-[#F8F7FC] p-8 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#434960]">
              <Cpu className="h-4 w-4 text-blue-600" />
              <span>System Architecture</span>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {project.architecture.map((arch) => (
                <div
                  key={arch.layer}
                  className="rounded-2xl border border-slate-900/8 bg-white p-5"
                >
                  <div className="text-sm font-bold text-[#121629]">{arch.layer}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[#434960]">
                    {arch.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-[#6c738d]">{project.verifiedScopeNote}</p>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-900/8 bg-gradient-to-r from-[#F5F9FF] to-[#FFFAF5] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#121629]">
                Want to see a voice walkthrough like {project.name}?
              </h2>
              <p className="mt-1 text-sm text-[#434960]">
                Book a private AI demo tailored to your calls and customer enquiries.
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
