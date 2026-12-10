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
    body: "A specialist AI Voice Agent agency built around one promise: your business never misses an incoming call.",
  },
  {
    num: "02",
    title: "Our Purpose",
    icon: Target,
    body: "Capture calls when teams are busy or offline and turn enquiries into structured opportunities.",
  },
  {
    num: "03",
    title: "Why Voice AI",
    icon: Headphones,
    body: "High-intent buyers, parents, and clients still pick up the phone—voice delivers instant human-like clarity.",
  },
  {
    num: "04",
    title: "Our Philosophy",
    icon: ShieldCheck,
    body: "Verified records govern prices, eligibility, and slots—natural language delivers warmth without guesswork.",
  },
  {
    num: "05",
    title: "Our Approach",
    icon: Compass,
    body: "Every agent is shaped around your real call scenarios, qualification rules, and human handoffs.",
  },
  {
    num: "06",
    title: "What We Build",
    icon: Layers,
    body: "24/7 voice agents, lead qualification flows, staff dashboards, and appointment booking systems.",
  },
];

export default function AboutPage() {
  return (
    <div className="gold-glass-backdrop">
      {/* Editorial Hero */}
      <section className="relative border-b border-amber-300/20 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-200">
                <span>About BILEKSA</span>
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-5xl">
                WE MAKE BUSINESS COMMUNICATION{" "}
                <span className="bileksa-gradient-text">SMARTER.</span>
              </h1>
              <p className="text-base text-slate-200 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
                BILEKSA builds intelligent AI voice experiences that answer calls, support
                customers, and capture opportunities 24/7.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full bileksa-gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-sm"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="premium-glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  <span>Book a Private AI Demo</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="premium-glass-card overflow-hidden rounded-[2rem] p-2">
                <Image
                  src="/images/about-office.jpg"
                  alt="Bright minimalist studio environment representing BILEKSA"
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

      {/* Six Crisp Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT_BLOCKS.map((block) => {
              const Icon = block.icon;
              return (
                <article
                  key={block.num}
                  className="premium-glass-card rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest bileksa-gradient-text">
                      {block.num}
                    </span>
                    <Icon className="h-5 w-5 text-amber-300" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-white">
                    {block.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">{block.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
