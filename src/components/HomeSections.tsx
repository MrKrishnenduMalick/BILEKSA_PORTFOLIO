"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  Clock,
  Headphones,
  Layers,
  MessageSquareText,
  PhoneCall,
  PhoneMissed,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
} from "lucide-react";
import { PROJECTS, SOLUTION_SHOWCASES } from "@/data/projects";
import { EstaraPreviewCard } from "./EstaraPreviewCard";

const BileksaRibbon3D = dynamic(
  () => import("./BileksaRibbon3D").then((m) => m.BileksaRibbon3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <Image
          src="/images/bileksa-logo.png"
          alt="BILEKSA 3D Logo"
          width={176}
          height={176}
          className="h-44 w-44 object-contain"
        />
      </div>
    ),
  }
);

gsap.registerPlugin(ScrollTrigger);

const PAIN_POINTS = [
  "Missed calls outside business hours",
  "Customers waiting on hold for simple answers",
  "Qualified leads lost when staff are busy",
  "Repeated everyday questions consuming team time",
  "Missed appointment and site-visit opportunities",
];

const SOLUTION_WORKFLOW = [
  { step: "01", label: "INCOMING CALL", sub: "Customer dials your number" },
  { step: "02", label: "AI ANSWERS", sub: "Immediate warm pickup 24/7" },
  { step: "03", label: "NATURAL CONVERSATION", sub: "Human-like spoken clarity" },
  { step: "04", label: "ENQUIRY HANDLED", sub: "Accurate business information" },
  { step: "05", label: "LEAD CAPTURED", sub: "Details & intent structured" },
  { step: "06", label: "APPOINTMENT BOOKED", sub: "Confirmed for your team" },
];

const CAPABILITIES = [
  {
    title: "24/7 Availability",
    desc: "Answers calls reliably across evenings, weekends, holidays, and peak enquiry hours without hold queues.",
    icon: Clock,
    tint: "bg-[#F5F9FF] text-blue-600",
  },
  {
    title: "Answers Incoming Calls",
    desc: "Picks up business calls within seconds with a calm, consistent brand voice tailored to your organisation.",
    icon: PhoneCall,
    tint: "bg-[#F8F7FC] text-violet-600",
  },
  {
    title: "Natural Conversations",
    desc: "Speaks naturally with callers, understands real questions, and keeps every interaction polite and clear.",
    icon: MessageSquareText,
    tint: "bg-[#FFFAF5] text-orange-600",
  },
  {
    title: "Handles Customer Enquiries",
    desc: "Provides accurate, business-specific answers grounded strictly in your verified offerings and policies.",
    icon: ShieldCheck,
    tint: "bg-[#F5F9FF] text-sky-600",
  },
  {
    title: "Captures and Qualifies Leads",
    desc: "Collects caller contact details, requirements, budgets, and timelines so your staff prioritise high-intent opportunities.",
    icon: UserCheck,
    tint: "bg-[#F8F7FC] text-fuchsia-600",
  },
  {
    title: "Books Appointments and Site Visits",
    desc: "Coordinates consultation slots, property site visits, and callbacks directly into your operational workflow.",
    icon: CalendarCheck2,
    tint: "bg-[#FFFAF5] text-amber-600",
  },
];

const SUPPORTING_CAPABILITIES = [
  "Human handoff when needed",
  "Business knowledge integration",
  "CRM integration where supported",
  "Appointment systems",
  "Follow-up workflows",
];

const INDUSTRIES = [
  {
    title: "REAL ESTATE",
    image: "/images/industry-real-estate.jpg",
    surface: "bg-[#F5F9FF]",
    accent: "text-blue-700",
    points: [
      "Property enquiries",
      "Buyer qualification",
      "Lead capture",
      "Property information",
      "Site visit coordination",
    ],
  },
  {
    title: "EDUCATION",
    image: "/images/industry-education.jpg",
    surface: "bg-[#F8F7FC]",
    accent: "text-violet-700",
    points: [
      "Admissions enquiries",
      "Course information",
      "Eligibility information",
      "Student and parent support",
      "Prospective student lead capture",
    ],
  },
  {
    title: "SERVICE BUSINESSES",
    image: "/images/industry-services.jpg",
    surface: "bg-[#FFFAF5]",
    accent: "text-orange-700",
    points: [
      "Incoming service calls",
      "Customer enquiries",
      "Service requests",
      "Appointment scheduling",
    ],
  },
];

const PROCESS_STAGES = [
  {
    num: "01",
    title: "Understand Your Business",
    desc: "We map your incoming call types, customer questions, qualification criteria, and team handoff rules.",
  },
  {
    num: "02",
    title: "Design the Voice Experience",
    desc: "We craft conversational flows, tone of voice, fallback boundaries, and escalation triggers.",
  },
  {
    num: "03",
    title: "Develop the AI Voice Agent",
    desc: "We build the deterministic rules, verified business knowledge layer, and call-handling workflows.",
  },
  {
    num: "04",
    title: "Test and Validate",
    desc: "We run structured scenario evaluations across real caller edge cases, languages, and failure paths.",
  },
  {
    num: "05",
    title: "Deploy",
    desc: "We connect your voice agent to telephony, appointment booking, and team notification channels.",
  },
  {
    num: "06",
    title: "Improve and Optimise",
    desc: "We review transcripts, refine responses, and expand call coverage based on real customer patterns.",
  },
];

export function BusinessProblemSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".workflow-node", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".workflow-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="border-t border-slate-900/6 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFAF5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 ring-1 ring-orange-200/70">
              <PhoneMissed className="h-3.5 w-3.5" />
              <span>The Everyday Call Gap</span>
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#121629] sm:text-4xl">
              CUSTOMERS CALL. YOUR AI ANSWERS.
            </h2>
            <p className="text-base leading-relaxed text-[#434960]">
              When customers pick up the phone, they want immediate clarity—not voicemail. Every
              unanswered ring is a missed chance to help a buyer, parent, or client.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {PAIN_POINTS.map((point) => (
                <div
                  key={point}
                  className="soft-card flex items-start gap-3 rounded-2xl p-4 sm:p-5"
                >
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                  <p className="text-sm font-medium text-[#121629]">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Solution Workflow */}
        <div className="mt-16 rounded-[2rem] border border-slate-900/8 bg-[#F5F9FF]/80 p-6 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                Solution Workflow
              </div>
              <h3 className="mt-1 text-xl font-bold text-[#121629] sm:text-2xl">
                From ringing telephone to confirmed opportunity
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#434960]">
              <Workflow className="h-4 w-4 text-violet-600" />
              <span>End-to-end call handling</span>
            </span>
          </div>

          <div className="workflow-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {SOLUTION_WORKFLOW.map((item, i) => (
              <div
                key={item.step}
                className="workflow-node relative flex flex-col justify-between rounded-2xl border border-slate-900/8 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bileksa-gradient-text">
                    {item.step}
                  </span>
                  {i < SOLUTION_WORKFLOW.length - 1 && (
                    <ArrowRight className="hidden lg:block h-3.5 w-3.5 text-slate-300" />
                  )}
                </div>
                <div className="mt-4">
                  <div className="text-xs font-extrabold tracking-wide text-[#121629]">
                    {item.label}
                  </div>
                  <p className="mt-1 text-xs text-[#6c738d]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-slate-900/6 bg-[#F8F7FC]/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/8 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
            <Headphones className="h-3.5 w-3.5" />
            <span>Voice Agent Capabilities</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
            MORE THAN ANSWERING CALLS.
          </h2>
          <p className="mt-4 text-base text-[#434960] sm:text-lg">
            Designed to deliver real business outcomes on every phone conversation—calmly,
            accurately, and around the clock.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="soft-card group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${cap.tint}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#121629]">{cap.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#434960]">
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Supporting Capabilities Bar */}
        <div className="mt-10 rounded-3xl border border-slate-900/8 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-bold text-[#121629]">
                Supporting Operational Capabilities
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SUPPORTING_CAPABILITIES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-900/8 bg-[#F5F9FF] px-4 py-1.5 text-xs font-semibold text-[#121629]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustrySolutionsSection() {
  return (
    <section id="industries" className="border-t border-slate-900/6 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F9FF] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              <span>Industry Solutions</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
              ONE VOICE. DIFFERENT BUSINESS NEEDS.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#434960]">
            Each voice agent is shaped around the exact questions, rules, and booking journeys of
            your industry.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.title}
              className={`overflow-hidden rounded-[2rem] border border-slate-900/8 ${ind.surface} flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={`${ind.title} environment`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <h3 className={`text-xs font-extrabold tracking-[0.18em] ${ind.accent}`}>
                    {ind.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {ind.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#121629]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bileksa-gradient-bg" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-7 pb-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121629] hover:text-blue-600 transition-colors"
                >
                  <span>Discuss {ind.title.toLowerCase()} voice agent</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SelectedWorkSection() {
  const estara = PROJECTS[0];
  const adamas = PROJECTS[1];

  return (
    <section
      id="selected-work"
      className="border-t border-slate-900/6 bg-[#F8F7FC]/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#434960] ring-1 ring-slate-900/8">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Selected Work</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
              REAL PROJECTS. PRACTICAL VOICE AI.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-5 py-2.5 text-sm font-semibold text-[#121629] hover:border-blue-300 hover:bg-[#F5F9FF] transition-colors"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Flagship Projects: ESTARA & Adamas AI */}
        <div className="mt-14 space-y-10">
          {/* Project 1: ESTARA */}
          <article className="soft-card overflow-hidden rounded-[2rem] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200/80">
                    {estara.statusLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#6c738d]">
                    PROJECT 01 · {estara.industry}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-[#121629]">
                    {estara.name}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-blue-700">
                    {estara.subtitle}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#434960]">
                  {estara.overview}
                </p>
                <ul className="space-y-2 text-sm text-[#121629]">
                  {estara.actualFunctionality.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#6c738d]">{estara.verifiedScopeNote}</p>
                <div className="pt-1">
                  <Link
                    href="/work/estara"
                    className="inline-flex items-center gap-2 rounded-full bileksa-gradient-bg px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                  >
                    <span>Explore ESTARA Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-slate-900/8">
                  <Image
                    src="/images/industry-real-estate.jpg"
                    alt="Modern residential architecture represented in ESTARA"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
                <EstaraPreviewCard />
              </div>
            </div>
          </article>

          {/* Project 2: Adamas AI */}
          <article className="soft-card overflow-hidden rounded-[2rem] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 order-2 lg:order-1 space-y-4">
                <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
                  <Image
                    src="/images/adamas-home.png"
                    alt="Adamas AI Tara Admissions Counsellor interface screenshot"
                    width={1280}
                    height={800}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-sm">
                  <Image
                    src="/images/adamas-dashboard.png"
                    alt="Adamas AI Admissions Staff Dashboard screenshot"
                    width={1280}
                    height={960}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 ring-1 ring-violet-200/80">
                    {adamas.statusLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#6c738d]">
                    PROJECT 02 · {adamas.industry}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-[#121629]">
                    {adamas.name}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-violet-700">
                    {adamas.subtitle}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#434960]">
                  {adamas.overview}
                </p>
                <ul className="space-y-2 text-sm text-[#121629]">
                  {adamas.actualFunctionality.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#6c738d]">{adamas.verifiedScopeNote}</p>
                <div className="pt-1">
                  <Link
                    href="/work/adamas-ai"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-5 py-2.5 text-sm font-semibold text-[#121629] hover:border-violet-300 hover:bg-[#F8F7FC]"
                  >
                    <span>Explore Adamas AI Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Clearly Labelled Solution Showcases */}
        <div className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6c738d]">
                Solution Showcases &amp; Blueprints
              </span>
              <h3 className="mt-1 text-2xl font-bold text-[#121629]">
                Ready-to-tailor voice agent architectures
              </h3>
            </div>
            <p className="text-xs text-[#6c738d]">
              Clearly labelled solution blueprints &amp; prototype concepts — distinct from completed demos above.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTION_SHOWCASES.map((item) => (
              <div
                key={item.id}
                className="soft-card flex flex-col justify-between rounded-3xl p-6 transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F5F9FF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      {item.statusLabel}
                    </span>
                    <span className="text-[11px] font-medium text-[#6c738d]">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-[#121629]">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#434960]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-900/8 pt-4">
                  <p className="text-xs font-semibold text-[#121629]">{item.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OurProcessSection() {
  return (
    <section id="process" className="border-t border-slate-900/6 bg-[#F5F9FF]/75 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 ring-1 ring-slate-900/8">
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Our Process</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
            FROM THE FIRST CALL TO A SMARTER BUSINESS.
          </h2>
          <p className="mt-4 text-base text-[#434960]">
            A structured six-stage engineering workflow designed for reliability, accuracy, and
            real business outcomes.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.num}
              className="soft-card relative rounded-3xl p-7 transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold bileksa-gradient-text">
                  {stage.num}
                </span>
                <span className="h-px flex-1 mx-4 bg-slate-200" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#121629]">{stage.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#434960]">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-slate-900/6 bg-white py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-[10%] h-96 w-96 rounded-full bg-[#E0EEFF]/70 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[8%] h-80 w-80 rounded-full bg-[#FFF0E5]/70 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bileksa-gradient-border overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-white via-[#F8F7FC] to-[#F5F9FF] p-8 sm:p-14 shadow-[0_30px_80px_-24px_rgba(37,99,235,0.16)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 ring-1 ring-slate-900/8">
                <span>Private AI Voice Walkthrough</span>
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
                NEVER MISS ANOTHER BUSINESS OPPORTUNITY.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#434960] sm:text-lg">
                Discover how a 24/7 AI voice agent can answer your calls, support your customers
                and capture opportunities.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bileksa-gradient-bg px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.5)] transition-all hover:-translate-y-0.5"
                >
                  <span>BOOK A PRIVATE AI DEMO</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-7 py-3.5 text-sm font-semibold text-[#121629] hover:border-blue-300 hover:bg-[#F5F9FF]"
                >
                  <span>CONTACT BILEKSA</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto h-72 w-72 sm:h-80 sm:w-80">
                <BileksaRibbon3D progress={0.62} scale={1.1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
