"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck, Clock, UserCheck } from "lucide-react";

export function HeroVideoShowcase() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      aria-label="BILEKSA 24/7 AI Voice Agent Hero"
      className="gold-glass-backdrop relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column inside subtle dark readability scrim */}
          <div className="lg:col-span-5 space-y-5">
            <div className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-200">
              <span className="h-2 w-2 rounded-full bileksa-gradient-bg" />
              <span>AI Voice Agent Agency</span>
            </div>

            <div className="space-y-2.5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-[3.35rem] xl:leading-[1.06]">
                YOUR BUSINESS NEVER MISSES A{" "}
                <span className="bileksa-gradient-text">CALL.</span>
              </h1>
              <p className="text-lg font-bold tracking-tight text-amber-200 sm:text-xl">
                MEET YOUR 24/7 AI VOICE AGENT.
              </p>
            </div>

            <p className="max-w-md text-base leading-relaxed text-slate-200 drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
              Answers incoming calls naturally, handles customer enquiries, qualifies leads, and
              books appointments around the clock.
            </p>

            {/* Quick Visual Outcome Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Clock, label: "24/7 Instant Pickup" },
                { icon: UserCheck, label: "Lead Capture" },
                { icon: CalendarCheck, label: "Auto Booking" },
              ].map((pill) => {
                const Icon = pill.icon;
                return (
                  <span
                    key={pill.label}
                    className="premium-glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-amber-300" />
                    <span>{pill.label}</span>
                  </span>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bileksa-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <span>BOOK A PRIVATE AI DEMO</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/work"
                className="premium-glass-card inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <span>EXPLORE OUR WORK</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Unobstructed Looping Video inside Premium Dark-Gold Glass Frame */}
          <div className="lg:col-span-7">
            <div className="premium-glass-card overflow-hidden rounded-[2.2rem] p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] bg-[#0b0e18]">
                <video
                  src="/videos/hero-call.mp4"
                  poster="/images/hero-frame-3.jpg"
                  autoPlay={!reducedMotion}
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Executive woman handling an incoming business call supported by BILEKSA AI Voice Agent"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-amber-200/30"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
