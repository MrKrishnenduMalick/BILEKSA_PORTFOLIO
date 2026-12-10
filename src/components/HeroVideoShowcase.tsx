"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  PhoneCall,
  Sparkles,
  UserCheck,
} from "lucide-react";

const LIVE_STEPS = [
  { label: "Call Connected", icon: PhoneCall },
  { label: "Enquiry Answered", icon: Sparkles },
  { label: "Details Captured", icon: UserCheck },
  { label: "Appointment Booked", icon: CalendarCheck },
];

export function HeroVideoShowcase() {
  const [stepIdx, setStepIdx] = useState(3);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setStepIdx(3);
      return;
    }

    let current = 0;
    setStepIdx(0);
    const id = window.setInterval(() => {
      current = (current + 1) % 4;
      setStepIdx(current);
    }, 2200);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="BILEKSA 24/7 AI Voice Agent Hero"
      className="gold-glass-backdrop relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Crisp Editorial Copy */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#121629] backdrop-blur-md shadow-xs">
              <span className="h-2 w-2 rounded-full bileksa-gradient-bg" />
              <span>AI Voice Agent Agency</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl xl:text-[3.35rem] xl:leading-[1.06]">
                YOUR BUSINESS NEVER MISSES A{" "}
                <span className="bileksa-gradient-text">CALL.</span>
              </h1>
              <p className="text-lg font-bold tracking-tight text-[#1e2547] sm:text-xl">
                MEET YOUR 24/7 AI VOICE AGENT.
              </p>
            </div>

            <p className="max-w-md text-base leading-relaxed text-[#434960]">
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-900/12 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-[#121629] backdrop-blur-md"
                  >
                    <Icon className="h-3.5 w-3.5 text-blue-600" />
                    <span>{pill.label}</span>
                  </span>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bileksa-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.48)] transition-transform hover:-translate-y-0.5"
              >
                <span>BOOK A PRIVATE AI DEMO</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-amber-900/15 bg-white/60 px-6 py-3.5 text-sm font-semibold text-[#121629] backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-white/85"
              >
                <span>EXPLORE OUR WORK</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Transparent Glass Video Stage + Floating Voice AI Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[2.2rem] border border-white/85 bg-white/40 p-2 backdrop-blur-lg shadow-[0_28px_70px_-24px_rgba(24,30,62,0.18)] ring-1 ring-amber-500/20">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] bg-[#F5F9FF]">
                <video
                  src="/videos/hero-call.mp4"
                  poster="/images/hero-frame-3.jpg"
                  autoPlay={!reducedMotion}
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Executive woman handling an incoming business call supported by BILEKSA AI Voice Agent"
                  className="h-full w-full object-cover object-left"
                />

                {/* Subtle glass highlight rim over video */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/50"
                />

                {/* Transparent Glass BILEKSA AI Voice Agent Interface Beside Her */}
                <div className="hidden sm:flex absolute right-4 top-5 md:right-5 md:top-6 w-[18rem] lg:w-[19.5rem] flex-col rounded-3xl border border-white/80 bg-white/68 p-4 md:p-5 backdrop-blur-xl shadow-[0_24px_50px_-14px_rgba(24,30,62,0.18)] ring-1 ring-amber-400/25">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/bileksa-logo.png"
                        alt="BILEKSA icon"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-lg object-contain bg-white/90 p-0.5 shadow-xs"
                      />
                      <div>
                        <div className="text-xs font-bold tracking-wide text-[#121629]">
                          BILEKSA
                        </div>
                        <div className="text-[11px] font-medium text-[#434960]">
                          24/7 AI Voice Agent
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live AI
                    </span>
                  </div>

                  {/* Animated Voice Waveform */}
                  <div
                    aria-label="Voice waveform"
                    className="mt-3 flex h-10 items-center justify-between gap-1 rounded-2xl border border-white/80 bg-white/60 px-3 py-2"
                  >
                    {[
                      0.45, 0.85, 0.6, 1, 0.72, 0.95, 0.5, 0.88, 0.65, 0.92,
                      0.55, 0.8, 0.45, 0.75, 0.6,
                    ].map((h, i) => (
                      <span
                        key={i}
                        className="voice-bar w-1.5 rounded-full bileksa-gradient-bg"
                        style={{
                          height: `${Math.round(h * 26)}px`,
                          animationDelay: `${i * 0.08}s`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Looping Status Steps */}
                  <div className="mt-3 space-y-1.5">
                    {LIVE_STEPS.map((st, idx) => {
                      const done = idx <= stepIdx;
                      const Icon = st.icon;
                      return (
                        <div
                          key={st.label}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300 ${
                            done
                              ? "border border-amber-400/35 bg-white/82 text-[#121629] shadow-2xs"
                              : "border border-white/50 bg-white/40 text-[#6c738d]"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Icon
                              className={`h-3.5 w-3.5 ${
                                done ? "text-blue-600" : "text-slate-400"
                              }`}
                            />
                            <span>{st.label}</span>
                          </span>
                          <CheckCircle2
                            className={`h-4 w-4 transition-colors ${
                              done ? "text-emerald-500" : "text-slate-300"
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile Voice AI Card */}
              <div className="sm:hidden mt-2 rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/bileksa-logo.png"
                      alt="BILEKSA icon"
                      width={26}
                      height={26}
                      className="h-6 w-6 rounded-md object-contain"
                    />
                    <span className="text-xs font-bold text-[#121629]">
                      BILEKSA 24/7 AI Voice Agent
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    Live AI
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {LIVE_STEPS.map((st) => (
                    <div
                      key={st.label}
                      className="flex items-center gap-1.5 rounded-xl bg-white/85 px-2.5 py-2 text-[11px] font-semibold text-[#121629]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span className="truncate">{st.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
