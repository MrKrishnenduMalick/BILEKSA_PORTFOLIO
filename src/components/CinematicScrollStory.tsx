"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  PhoneCall,
  PhoneIncoming,
  Sparkles,
  UserCheck,
} from "lucide-react";

const BileksaRibbon3D = dynamic(
  () => import("./BileksaRibbon3D").then((m) => m.BileksaRibbon3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <Image
          src="/images/bileksa-logo.png"
          alt="BILEKSA 3D emblem"
          width={176}
          height={176}
          className="h-44 w-44 object-contain opacity-90"
        />
      </div>
    ),
  }
);

gsap.registerPlugin(ScrollTrigger);

const STORY_FRAMES = [
  { id: 1, label: "01 Incoming Call" },
  { id: 2, label: "02 Picking Up" },
  { id: 3, label: "03 AI Connection" },
  { id: 4, label: "04 Enquiry Handled" },
  { id: 5, label: "05 3D Transformation" },
  { id: 6, label: "06 Website Reveal" },
];

const WEBSITE_PANELS = [
  { title: "How It Works", sub: "Incoming call to booked visit", href: "#how-it-works", pos: "lg:-translate-x-72 lg:-translate-y-44" },
  { title: "Voice Agent Capabilities", sub: "24/7 natural conversations", href: "#capabilities", pos: "lg:translate-x-72 lg:-translate-y-44" },
  { title: "Industry Solutions", sub: "Real estate, education & services", href: "#industries", pos: "lg:-translate-x-80 lg:-translate-y-4" },
  { title: "Selected Work", sub: "ESTARA & Adamas AI", href: "#selected-work", pos: "lg:translate-x-80 lg:-translate-y-4" },
  { title: "Customer Feedback", sub: "Industry perspectives wall", href: "#perspectives", pos: "lg:-translate-x-72 lg:translate-y-40" },
  { title: "Our Process", sub: "6-stage voice engineering", href: "#process", pos: "lg:translate-x-72 lg:translate-y-40" },
  { title: "Contact", sub: "Book a private AI demo", href: "/contact", pos: "lg:translate-y-52" },
];

const STATUS_STEPS = [
  { label: "Call Connected", threshold: 0.34, icon: PhoneCall },
  { label: "Enquiry Answered", threshold: 0.45, icon: Sparkles },
  { label: "Customer Details Captured", threshold: 0.54, icon: UserCheck },
  { label: "Appointment Booked", threshold: 0.61, icon: CalendarCheck },
];

export function CinematicScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 72px",
        end: "+=2800",
        pin: stageRef.current,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });

      return () => {
        trigger.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  const activeFrame = useMemo(() => {
    if (progress < 0.16) return 1;
    if (progress < 0.34) return 2;
    if (progress < 0.5) return 3;
    if (progress < 0.68) return 4;
    if (progress < 0.84) return 5;
    return 6;
  }, [progress]);

  // Smooth opacities & transforms derived from scroll progress
  const heroCopyOpacity =
    progress < 0.62 ? 1 : Math.max(0, 1 - (progress - 0.62) / 0.14);
  const sceneOpacity =
    progress < 0.64 ? 1 : Math.max(0, 1 - (progress - 0.64) / 0.14);
  const frame2Blend = Math.min(1, Math.max(0, (progress - 0.12) / 0.12));
  const frame3Blend = Math.min(1, Math.max(0, (progress - 0.3) / 0.12));
  const ribbonOpacity = Math.min(1, Math.max(0, (progress - 0.66) / 0.14));
  const panelsOpacity = Math.min(1, Math.max(0, (progress - 0.82) / 0.12));

  const jumpToFrame = (frameId: number) => {
    const targets: Record<number, number> = {
      1: 0.04,
      2: 0.22,
      3: 0.42,
      4: 0.62,
      5: 0.76,
      6: 0.94,
    };
    const p = targets[frameId] ?? 0;
    if (reducedMotion || window.innerWidth < 1024) {
      setProgress(p);
      return;
    }
    const container = containerRef.current;
    if (!container) return;
    const top = container.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({
      top: top + p * 2800,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={containerRef}
      aria-label="BILEKSA Hero and 3D Scroll Story"
      className="relative bg-gradient-to-b from-white via-[#F8F7FC]/60 to-[#F5F9FF]/70"
    >
      {/* Subtle pastel ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#E0EEFF]/60 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[10%] h-[24rem] w-[24rem] rounded-full bg-[#F3E8FF]/60 blur-[110px]"
      />

      <div
        ref={stageRef}
        className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 lg:px-8 lg:py-6"
      >
        {/* Main Hero + Human Scene Layer (Frames 1–4) */}
        <div
          style={{
            opacity: sceneOpacity,
            pointerEvents: sceneOpacity < 0.2 ? "none" : "auto",
            transform: `scale(${1 - Math.max(0, progress - 0.64) * 0.16})`,
          }}
          className="grid items-center gap-8 transition-transform duration-150 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Column: Hero Messaging */}
          <div
            style={{ opacity: heroCopyOpacity }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 shadow-xs">
              <span className="h-2 w-2 rounded-full bileksa-gradient-bg" />
              <span>AI Voice Agent Agency</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold tracking-tight text-[#121629] sm:text-5xl xl:text-[3.35rem] xl:leading-[1.06]">
                YOUR BUSINESS NEVER MISSES A{" "}
                <span className="bileksa-gradient-text">CALL.</span>
              </h1>
              <p className="text-lg font-bold tracking-tight text-[#1e2547] sm:text-xl">
                MEET YOUR 24/7 AI VOICE AGENT.
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#434960]">
              Intelligent voice agents that answer incoming business calls, speak naturally with
              customers, handle enquiries and capture opportunities around the clock—even when your
              team is unavailable.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bileksa-gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-10px_rgba(124,58,237,0.55)]"
              >
                <span>BOOK A PRIVATE AI DEMO</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-6 py-3.5 text-sm font-semibold text-[#121629] shadow-xs transition-all hover:border-blue-300 hover:bg-[#F5F9FF]"
              >
                <span>EXPLORE OUR WORK</span>
              </Link>
            </div>

            {/* Frame Status Indicator Pill */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-900/8 bg-white/85 px-4 py-2 text-xs text-[#434960] shadow-xs">
                <span className="font-semibold text-[#121629]">
                  {STORY_FRAMES[activeFrame - 1]?.label}
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  {activeFrame === 1 && "Incoming business call arrives at the desk."}
                  {activeFrame === 2 && "Scroll lifts the receiver seamlessly."}
                  {activeFrame === 3 && "BILEKSA AI Voice Agent connects live."}
                  {activeFrame === 4 && "Enquiry answered, details captured, visit booked."}
                  {activeFrame >= 5 && "Transforming into the BILEKSA 3D core."}
                </span>
              </div>
            </div>
          </div>

          {/* Right/Main Visual Column: Large Woman + Floating BILEKSA Voice Interface Beside Her */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/8 bg-white shadow-[0_30px_80px_-24px_rgba(18,22,41,0.16)]">
              {/* Consistent 3-frame human photograph stack */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F9FF]"
                style={{
                  transform: `scale(${1 + Math.min(progress, 0.55) * 0.06})`,
                  transition: "transform 0.15s ease-out",
                }}
              >
                <Image
                  src="/images/hero-frame-1.jpg"
                  alt="Professional woman noticing an incoming business call in a bright executive office"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-left"
                />
                <Image
                  src="/images/hero-frame-2.jpg"
                  alt="Executive reaching to pick up the office telephone receiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{ opacity: frame2Blend }}
                  className="object-cover object-left"
                />
                <Image
                  src="/images/hero-frame-3.jpg"
                  alt="Executive speaking comfortably with the BILEKSA AI Voice Agent beside her"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{ opacity: frame3Blend }}
                  className="object-cover object-left"
                />

                {/* Incoming Call Ring Pill near phone in Frame 1–2 */}
                <div
                  style={{
                    opacity: Math.max(0, 1 - frame3Blend * 1.4),
                  }}
                  className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 inline-flex items-center gap-2.5 rounded-2xl border border-blue-200/80 bg-white/92 px-3.5 py-2 shadow-lg backdrop-blur-md"
                >
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-600" />
                  </span>
                  <PhoneIncoming className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-[#121629]">
                    Incoming Business Call
                  </span>
                </div>

                {/* BILEKSA AI Voice Agent Interface BESIDE HER at Shoulder/Eye Level */}
                <div className="hidden sm:flex absolute right-4 top-6 md:right-6 md:top-8 w-[18.5rem] lg:w-[20.5rem] flex-col rounded-3xl border border-white/80 bg-white/92 p-4 md:p-5 shadow-[0_24px_60px_-14px_rgba(37,99,235,0.22)] backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/bileksa-logo.png"
                        alt="BILEKSA icon"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-lg object-contain bg-white p-0.5 shadow-xs"
                      />
                      <div>
                        <div className="text-xs font-bold tracking-wide text-[#121629]">
                          BILEKSA
                        </div>
                        <div className="text-[11px] font-medium text-[#6c738d]">
                          AI Voice Agent
                        </div>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        progress >= 0.3
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          progress >= 0.3 ? "bg-emerald-500" : "bg-blue-500"
                        }`}
                      />
                      {progress >= 0.3 ? "Live Call" : "Ready"}
                    </span>
                  </div>

                  {/* Animated Voice Waveform */}
                  <div
                    aria-label="Voice waveform"
                    className="mt-3.5 flex h-11 items-center justify-between gap-1 rounded-2xl bg-[#F5F9FF] px-3 py-2 border border-blue-100/70"
                  >
                    {[
                      0.45, 0.85, 0.6, 1, 0.72, 0.95, 0.5, 0.88, 0.65, 0.92,
                      0.55, 0.8, 0.45, 0.75, 0.6,
                    ].map((h, i) => (
                      <span
                        key={i}
                        className="voice-bar w-1.5 rounded-full bileksa-gradient-bg"
                        style={{
                          height: `${Math.round(h * 28)}px`,
                          animationDelay: `${i * 0.08}s`,
                          opacity: progress >= 0.16 ? 1 : 0.45,
                        }}
                      />
                    ))}
                  </div>

                  {/* Frame 4 Status Transitions */}
                  <div className="mt-3.5 space-y-2">
                    {STATUS_STEPS.map((st, idx) => {
                      const active = progress >= st.threshold || (idx === 0 && progress < 0.34);
                      const completed = progress >= st.threshold;
                      const Icon = st.icon;
                      return (
                        <div
                          key={st.label}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                            completed
                              ? "bg-[#F8F7FC] text-[#121629] ring-1 ring-violet-200/80"
                              : active
                                ? "bg-white text-[#434960] ring-1 ring-slate-200/80"
                                : "bg-slate-50/70 text-[#6c738d] opacity-70"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Icon
                              className={`h-3.5 w-3.5 ${
                                completed ? "text-blue-600" : "text-slate-400"
                              }`}
                            />
                            <span>{st.label}</span>
                          </span>
                          <CheckCircle2
                            className={`h-4 w-4 transition-colors ${
                              completed ? "text-emerald-500" : "text-slate-300"
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile-friendly readable AI Voice Agent card directly underneath */}
              <div className="sm:hidden border-t border-slate-900/8 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/bileksa-logo.png"
                      alt="BILEKSA icon"
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-lg object-contain"
                    />
                    <span className="text-xs font-bold text-[#121629]">
                      BILEKSA AI Voice Agent
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    24/7 Active
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {STATUS_STEPS.map((st) => (
                    <div
                      key={st.label}
                      className="flex items-center gap-1.5 rounded-xl bg-[#F8F7FC] px-2.5 py-2 text-[11px] font-medium text-[#121629]"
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

        {/* Frame 5 & 6 Overlay Layer: BILEKSA 3D Ribbon Transformation + Floating Website Panels */}
        {ribbonOpacity > 0.02 && (
          <div
            style={{
              opacity: ribbonOpacity,
              pointerEvents: ribbonOpacity > 0.35 ? "auto" : "none",
            }}
            className="hidden lg:flex absolute inset-0 flex-col items-center justify-center px-6"
          >
            <div className="relative flex h-[34rem] w-full max-w-6xl items-center justify-center">
              {/* Central 3D BILEKSA Ribbon Logo */}
              <div className="relative z-10 h-80 w-80">
                <BileksaRibbon3D
                  progress={Math.min(1, Math.max(0, (progress - 0.65) / 0.35))}
                  reducedMotion={reducedMotion}
                  scale={1.08}
                />
                <div className="pointer-events-none -mt-4 text-center">
                  <div className="text-xs font-bold uppercase tracking-[0.26em] text-[#6c738d]">
                    BILEKSA VOICE CORE
                  </div>
                  <div className="mt-1 text-xl font-bold text-[#121629]">
                    Every Business Call, Handled Intelligently.
                  </div>
                </div>
              </div>

              {/* 7 Floating Website Panels Emerging Around the 3D Logo */}
              {WEBSITE_PANELS.map((panel, idx) => (
                <Link
                  key={panel.title}
                  href={panel.href}
                  style={{
                    opacity: panelsOpacity,
                    transform: `scale(${0.86 + panelsOpacity * 0.14})`,
                    transitionDelay: `${idx * 35}ms`,
                  }}
                  className={`absolute z-20 w-56 rounded-2xl border border-slate-900/8 bg-white/92 p-4 shadow-[0_18px_40px_-14px_rgba(37,99,235,0.18)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-blue-300 ${panel.pos}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#121629]">
                      {panel.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                  </div>
                  <p className="mt-1 text-[11px] text-[#6c738d]">{panel.sub}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Chapter Scrubber / Progress Bar */}
        <div className="mt-6 lg:mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/8 bg-white/88 px-4 py-2.5 backdrop-blur-md shadow-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {STORY_FRAMES.map((frame) => {
              const isCurrent = activeFrame === frame.id;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => jumpToFrame(frame.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    isCurrent
                      ? "bileksa-gradient-bg text-white shadow-xs"
                      : "text-[#434960] hover:bg-[#F5F9FF] hover:text-[#121629]"
                  }`}
                >
                  {frame.label}
                </button>
              );
            })}
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#6c738d]">
            <span>{reducedMotion ? "Interactive Chapter Preview" : "Scroll to control story"}</span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full bileksa-gradient-bg transition-all duration-100"
                style={{ width: `${Math.max(8, Math.round(progress * 100))}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
