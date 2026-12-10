import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Headphones, Layers, ShieldCheck, Sparkles, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About — We Make Business Communication Smarter",
  description:
    "BILEKSA is a founder-led specialist AI Voice Agent agency focused on helping businesses answer incoming calls 24/7 with clarity and reliability.",
};

const ABOUT_BLOCKS = [
  {
    num: "01",
    title: "About BILEKSA",
    icon: Sparkles,
    surface: "bg-white",
    body: "BILEKSA is a specialist AI Voice Agent agency dedicated to one clear outcome: ensuring your business never misses an important incoming call. Rather than offering generic automation checklists, we focus deeply on natural spoken communication, business-specific enquiry handling, lead qualification, and appointment scheduling.",
  },
  {
    num: "02",
    title: "Our Purpose",
    icon: Target,
    surface: "bg-[#F8F7FC]",
    body: "Growing organisations lose genuine opportunities every day simply because phones ring when staff are in meetings, on site visits, or offline for the evening. Our purpose is to bridge that gap with calm, dependable voice experiences that serve callers immediately and hand structured opportunities back to your human team.",
  },
  {
    num: "03",
    title: "Why Voice AI",
    icon: Headphones,
    surface: "bg-[#F5F9FF]",
    body: "When a property buyer, prospective student parent, or urgent service client has a question, they still pick up the phone. Voice remains the highest-intent customer channel. Intelligent voice agents allow businesses to respond within seconds with natural conversation—not frustrating keypad menus or unanswered voicemail.",
  },
  {
    num: "04",
    title: "Our Philosophy",
    icon: ShieldCheck,
    surface: "bg-[#FFFAF5]",
    body: "Trustworthy voice AI requires discipline. A business voice agent should never guess a price, invent a policy, or promise a slot that does not exist. We design systems where verified records and deterministic rules govern factual claims, while natural language delivers warmth and clarity.",
  },
  {
    num: "05",
    title: "Our Approach",
    icon: Compass,
    surface: "bg-white",
    body: "Every engagement starts with your actual incoming call scenarios—not templates. We map what callers ask, what details your team needs captured, when a conversation should escalate to human staff, and how appointments or site visits are confirmed.",
  },
  {
    num: "06",
    title: "What We Build",
    icon: Layers,
    surface: "bg-[#F8F7FC]",
    body: "We build domain-specific 24/7 AI voice agents, caller-qualification workflows, verified knowledge Q&A layers, structured staff dashboards, and appointment-booking flows—tailored for real estate teams, education institutions, and service businesses.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-slate-900/6 bg-gradient-to-b from-[#F8F7FC] via-white to-white py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] h-96 w-96 rounded-full bg-[#E0EEFF]/70 blur-[110px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 ring-1 ring-slate-900/8">
                <span>About BILEKSA</span>
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                WE MAKE BUSINESS COMMUNICATION{" "}
                <span className="bileksa-gradient-text">SMARTER.</span>
              </h1>
              <p className="text-lg leading-relaxed text-[#434960]">
                BILEKSA focuses on building intelligent AI voice experiences that help businesses
                answer calls, support customers and capture opportunities.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full bileksa-gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-sm"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-6 py-3 text-sm font-semibold text-[#121629] hover:bg-[#F5F9FF]"
                >
                  <span>Book a Private AI Demo</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-slate-900/8 bg-white p-2 shadow-[0_28px_70px_-24px_rgba(18,22,41,0.16)]">
                <Image
                  src="/images/about-office.jpg"
                  alt="Bright minimalist architectural studio environment representing BILEKSA"
                  width={1408}
                  height={768}
                  priority
                  className="aspect-[16/10] w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Editorial Sections */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT_BLOCKS.map((block) => {
              const Icon = block.icon;
              return (
                <article
                  key={block.num}
                  className={`rounded-3xl border border-slate-900/8 ${block.surface} p-8 shadow-xs transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest bileksa-gradient-text">
                      {block.num}
                    </span>
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#121629]">
                    {block.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#434960]">
                    {block.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Editorial CTA */}
      <section className="border-t border-slate-900/6 bg-[#F5F9FF] py-16 sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-[#121629] sm:text-3xl">
              Built around real business conversations.
            </h2>
            <p className="mt-2 text-sm text-[#434960]">
              Share how your business handles incoming calls today and see how a dedicated 24/7 AI
              voice agent can help.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bileksa-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-sm"
          >
            <span>Talk With BILEKSA</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
