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
import { AdamasDashboardShowcase } from "./AdamasDashboardShowcase";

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
  "Missed calls after hours",
  "Long wait times for simple answers",
  "Lost leads when staff are busy",
  "Repetitive daily enquiries",
  "Missed appointment bookings",
];

const SOLUTION_WORKFLOW = [
  { step: "01", label: "INCOMING CALL", sub: "Instant pickup" },
  { step: "02", label: "AI ANSWERS", sub: "24/7 readiness" },
  { step: "03", label: "NATURAL CONVERSATION", sub: "Human clarity" },
  { step: "04", label: "ENQUIRY HANDLED", sub: "Verified answers" },
  { step: "05", label: "LEAD CAPTURED", sub: "Structured intent" },
  { step: "06", label: "APPOINTMENT BOOKED", sub: "Team notified" },
];

const CAPABILITIES = [
  {
    title: "24/7 Availability",
    desc: "Active nights, weekends, and peak call hours.",
    icon: Clock,
    tint: "bg-[#F5F9FF] text-blue-600",
  },
  {
    title: "Answers Incoming Calls",
    desc: "Picks up every ring in your brand voice.",
    icon: PhoneCall,
    tint: "bg-[#F8F7FC] text-violet-600",
  },
  {
    title: "Natural Conversations",
    desc: "Polite, fluid spoken dialogue with zero robotic menus.",
    icon: MessageSquareText,
    tint: "bg-[#FFFAF5] text-orange-600",
  },
  {
    title: "Handles Customer Enquiries",
    desc: "Shares verified facts tailored to your business.",
    icon: ShieldCheck,
    tint: "bg-[#F5F9FF] text-sky-600",
  },
  {
    title: "Captures & Qualifies Leads",
    desc: "Logs contact details, budget, and intent automatically.",
    icon: UserCheck,
    tint: "bg-[#F8F7FC] text-fuchsia-600",
  },
  {
    title: "Books Appointments & Visits",
    desc: "Schedules site visits, callbacks, and consultations.",
    icon: CalendarCheck2,
    tint: "bg-[#FFFAF5] text-amber-600",
  },
];

const SUPPORTING_CAPABILITIES = [
  "Human handoff",
  "Business knowledge",
  "CRM sync",
  "Appointment systems",
  "Follow-up workflows",
];

const INDUSTRIES = [
  {
    title: "REAL ESTATE",
    image: "/images/industry-real-estate.jpg",
    accent: "text-blue-700",
    points: [
      "Property enquiries",
      "Buyer qualification",
      "Lead capture",
      "Property details",
      "Site visit booking",
    ],
  },
  {
    title: "EDUCATION",
    image: "/images/industry-education.jpg",
    accent: "text-violet-700",
    points: [
      "Admissions enquiries",
      "Course information",
      "Eligibility checks",
      "Parent & student support",
      "Prospective lead capture",
    ],
  },
  {
    title: "SERVICE BUSINESSES",
    image: "/images/industry-services.jpg",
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
  { num: "01", title: "Understand Your Business", desc: "Map call types, goals, and escalation rules." },
  { num: "02", title: "Design the Voice Experience", desc: "Shape tone, dialogue flow, and guardrails." },
  { num: "03", title: "Develop the AI Voice Agent", desc: "Build verified facts and booking workflows." },
  { num: "04", title: "Test and Validate", desc: "Evaluate real caller scenarios and languages." },
  { num: "05", title: "Deploy", desc: "Connect telephony, calendars, and team alerts." },
  { num: "06", title: "Improve and Optimise", desc: "Refine performance from live call patterns." },
];

export function BusinessProblemSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".workflow-node", {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".workflow-grid",
          start: "top 82%",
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
      className="gold-glass-backdrop relative py-20 sm:py-24"
    >
      <div className="gold-strip-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">
              <PhoneMissed className="h-3.5 w-3.5 text-orange-500" />
              <span>Why Businesses Miss Calls</span>
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#121629] sm:text-4xl">
              CUSTOMERS CALL. YOUR AI ANSWERS.
            </h2>
            <p className="text-base text-[#434960]">
              Turn every missed ring into a calm, qualified conversation.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-wrap gap-3">
            {PAIN_POINTS.map((point) => (
              <div
                key={point}
                className="premium-glass-card inline-flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold text-[#121629]"
              >
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Solution Workflow */}
        <div className="premium-glass-card mt-12 rounded-[2rem] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-[#121629] sm:text-xl">
              From incoming call to booked opportunity
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6c738d]">
              <Workflow className="h-4 w-4 text-blue-600" />
              <span>Automated Voice Flow</span>
            </span>
          </div>

          <div className="workflow-grid mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
            {SOLUTION_WORKFLOW.map((item, i) => (
              <div
                key={item.step}
                className="workflow-node soft-card flex flex-col justify-between rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold bileksa-gradient-text">
                    {item.step}
                  </span>
                  {i < SOLUTION_WORKFLOW.length - 1 && (
                    <ArrowRight className="hidden lg:block h-3.5 w-3.5 text-amber-500/60" />
                  )}
                </div>
                <div className="mt-3">
                  <div className="text-xs font-extrabold tracking-wide text-[#121629]">
                    {item.label}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#6c738d]">{item.sub}</p>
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
      className="gold-glass-backdrop relative py-20 sm:py-24"
    >
      <div className="gold-strip-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
            <Headphones className="h-3.5 w-3.5" />
            <span>Capabilities</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
            MORE THAN ANSWERING CALLS.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="premium-glass-card group rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${cap.tint}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#121629]">{cap.title}</h3>
                <p className="mt-1.5 text-sm text-[#434960]">{cap.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="premium-glass-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#121629]">
            <Layers className="h-4 w-4 text-amber-600" />
            <span>Built-in Operational Integrations</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SUPPORTING_CAPABILITIES.map((item) => (
              <span
                key={item}
                className="rounded-full border border-amber-900/12 bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#121629]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustrySolutionsSection() {
  return (
    <section id="industries" className="gold-glass-backdrop relative py-20 sm:py-24">
      <div className="gold-strip-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              <span>Industries</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
              ONE VOICE. DIFFERENT BUSINESS NEEDS.
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.title}
              className="premium-glass-card overflow-hidden rounded-[2rem] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={`${ind.title} environment`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className={`text-xs font-extrabold tracking-[0.18em] ${ind.accent}`}>
                    {ind.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2">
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
              <div className="px-6 pb-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121629] hover:text-blue-600 transition-colors"
                >
                  <span>Book demo</span>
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
      className="gold-glass-backdrop relative py-20 sm:py-24"
    >
      <div className="gold-strip-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#121629]">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              <span>Selected Work</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
              REAL PROJECTS. PRACTICAL VOICE AI.
            </h2>
          </div>
          <Link
            href="/work"
            className="premium-glass-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#121629] transition-transform hover:-translate-y-0.5"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Flagship Interactive Dashboards: ESTARA & Adamas AI */}
        <div className="mt-12 space-y-8">
          {/* ESTARA */}
          <article className="premium-glass-card overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200/80">
                    {estara.statusLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#6c738d]">
                    {estara.industry}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-[#121629]">
                    {estara.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-blue-700">
                    {estara.subtitle}
                  </p>
                </div>
                <p className="text-sm text-[#434960]">
                  Qualifies property buyers, enforces strict budgets, and sends visit-ready leads
                  to your sales dashboard.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["1,182 Listings", "4 Languages", "Site Visit Booking", "Fact-Checked"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#121629] ring-1 ring-slate-900/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-1">
                  <Link
                    href="/work/estara"
                    className="inline-flex items-center gap-2 rounded-full bileksa-gradient-bg px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                  >
                    <span>ESTARA Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <EstaraPreviewCard />
              </div>
            </div>
          </article>

          {/* Adamas AI */}
          <article className="premium-glass-card overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 order-2 lg:order-1">
                <AdamasDashboardShowcase />
              </div>

              <div className="lg:col-span-4 order-1 lg:order-2 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 ring-1 ring-violet-200/80">
                    {adamas.statusLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#6c738d]">
                    {adamas.industry}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-[#121629]">
                    {adamas.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-violet-700">
                    {adamas.subtitle}
                  </p>
                </div>
                <p className="text-sm text-[#434960]">
                  Guides students and parents on courses, eligibility, fees, and campus hostel facts
                  while logging admissions callbacks.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["30 Vapi Tools", "2,096 Scenarios", "EN / HI / Hinglish", "Callback Queue"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#121629] ring-1 ring-slate-900/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-1">
                  <Link
                    href="/work/adamas-ai"
                    className="premium-glass-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#121629] hover:border-violet-300"
                  >
                    <span>Adamas AI Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Solution Blueprints */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTION_SHOWCASES.map((item) => (
            <div
              key={item.id}
              className="premium-glass-card flex flex-col justify-between rounded-3xl p-5 transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
                    {item.statusLabel}
                  </span>
                  <span className="text-[11px] font-medium text-[#6c738d]">
                    {item.categoryLabel}
                  </span>
                </div>
                <h4 className="mt-3.5 text-base font-bold text-[#121629]">{item.title}</h4>
                <p className="mt-1.5 text-xs text-[#434960]">{item.outcome}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OurProcessSection() {
  return (
    <section id="process" className="gold-glass-backdrop relative py-20 sm:py-24">
      <div className="gold-strip-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Our Process</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
            FROM THE FIRST CALL TO A SMARTER BUSINESS.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.num}
              className="premium-glass-card rounded-3xl p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl font-extrabold bileksa-gradient-text">
                  {stage.num}
                </span>
                <span className="gold-strip-line flex-1" />
              </div>
              <h3 className="mt-3.5 text-lg font-bold text-[#121629]">{stage.title}</h3>
              <p className="mt-1.5 text-sm text-[#434960]">{stage.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="gold-glass-backdrop relative py-20 sm:py-24">
      <div className="gold-strip-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bileksa-gradient-border premium-glass-card overflow-hidden rounded-[2.5rem] p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800 ring-1 ring-amber-200/80">
                <span>Private AI Voice Demo</span>
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#121629] sm:text-5xl">
                NEVER MISS ANOTHER BUSINESS OPPORTUNITY.
              </h2>
              <p className="max-w-xl text-base text-[#434960]">
                Discover how a 24/7 AI voice agent answers calls and captures opportunities for
                your team.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bileksa-gradient-bg px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.5)] transition-transform hover:-translate-y-0.5"
                >
                  <span>BOOK A PRIVATE AI DEMO</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="premium-glass-card inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#121629]"
                >
                  <span>CONTACT BILEKSA</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto h-68 w-68 sm:h-76 sm:w-76">
                <BileksaRibbon3D progress={0.62} scale={1.08} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
