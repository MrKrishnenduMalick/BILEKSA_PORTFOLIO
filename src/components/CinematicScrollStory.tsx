"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  { id: 1, label: "01 Incoming Call", note: "Incoming business call arrives." },
  { id: 2, label: "02 Picking Up", note: "Receiver lifted on scroll." },
  { id: 3, label: "03 AI Connection", note: "BILEKSA Voice Agent connects." },
  { id: 4, label: "04 Enquiry Handled", note: "Answered, captured, booked." },
  { id: 5, label: "05 3D Logo", note: "BILEKSA 3D core revealed." },
  { id: 6, label: "06 Site Unfolds", note: "Explore all sections below." },
];

const WEBSITE_PANELS = [
  { title: "How It Works", sub: "Call to booking flow", href: "#how-it-works", pos: "lg:-translate-x-72 lg:-translate-y-44" },
  { title: "Voice Capabilities", sub: "24/7 natural calls", href: "#capabilities", pos: "lg:translate-x-72 lg:-translate-y-44" },
  { title: "Industry Solutions", sub: "Real estate & education", href: "#industries", pos: "lg:-translate-x-80 lg:-translate-y-4" },
  { title: "Selected Work", sub: "ESTARA & Adamas AI", href: "#selected-work", pos: "lg:translate-x-80 lg:-translate-y-4" },
  { title: "Perspectives", sub: "Editorial review wall", href: "#perspectives", pos: "lg:-translate-x-72 lg:translate-y-40" },
  { title: "Our Process", sub: "6-stage build timeline", href: "#process", pos: "lg:translate-x-72 lg:translate-y-40" },
  { title: "Contact", sub: "Book a private AI demo", href: "/contact", pos: "lg:translate-y-52" },
];

const STATUS_STEPS = [
  { label: "Call Connected", threshold: 0.3, icon: PhoneCall },
  { label: "Enquiry Answered", threshold: 0.42, icon: Sparkles },
  { label: "Customer Details Captured", threshold: 0.52, icon: UserCheck },
  { label: "Appointment Booked", threshold: 0.6, icon: CalendarCheck },
];

export function CinematicScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Direct DOM refs so 60fps scroll updates NEVER trigger React re-renders
  const progressRef = useRef(0);
  const sceneLayerRef = useRef<HTMLDivElement>(null);
  const copyLayerRef = useRef<HTMLDivElement>(null);
  const photoZoomRef = useRef<HTMLDivElement>(null);
  const frame2ImgRef = useRef<HTMLImageElement>(null);
  const frame3ImgRef = useRef<HTMLImageElement>(null);
  const incomingPillRef = useRef<HTMLDivElement>(null);
  const ribbonOverlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const statusRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statusCheckRefs = useRef<(SVGSVGElement | null)[]>([]);

  const [activeFrame, setActiveFrame] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);

  const applyProgressToDom = (p: number) => {
    progressRef.current = p;

    const frame =
      p < 0.16 ? 1 : p < 0.34 ? 2 : p < 0.5 ? 3 : p < 0.66 ? 4 : p < 0.84 ? 5 : 6;
    setActiveFrame((prev) => (prev === frame ? prev : frame));

    const heroCopyOpacity = p < 0.6 ? 1 : Math.max(0, 1 - (p - 0.6) / 0.14);
    const sceneOpacity = p < 0.62 ? 1 : Math.max(0, 1 - (p - 0.62) / 0.14);
    const sceneScale = 1 - Math.max(0, p - 0.62) * 0.15;
    const frame2Blend = Math.min(1, Math.max(0, (p - 0.12) / 0.12));
    const frame3Blend = Math.min(1, Math.max(0, (p - 0.3) / 0.12));
    const ribbonOpacity = Math.min(1, Math.max(0, (p - 0.64) / 0.14));
    const panelsOpacity = Math.min(1, Math.max(0, (p - 0.8) / 0.14));

    if (copyLayerRef.current) {
      copyLayerRef.current.style.opacity = String(heroCopyOpacity);
    }
    if (sceneLayerRef.current) {
      sceneLayerRef.current.style.opacity = String(sceneOpacity);
      sceneLayerRef.current.style.transform = `scale3d(${sceneScale}, ${sceneScale}, 1)`;
      sceneLayerRef.current.style.pointerEvents = sceneOpacity < 0.2 ? "none" : "auto";
    }
    if (photoZoomRef.current) {
      const z = 1 + Math.min(p, 0.55) * 0.055;
      photoZoomRef.current.style.transform = `scale3d(${z}, ${z}, 1)`;
    }
    if (frame2ImgRef.current) frame2ImgRef.current.style.opacity = String(frame2Blend);
    if (frame3ImgRef.current) frame3ImgRef.current.style.opacity = String(frame3Blend);
    if (incomingPillRef.current) {
      incomingPillRef.current.style.opacity = String(Math.max(0, 1 - frame3Blend * 1.5));
    }
    if (ribbonOverlayRef.current) {
      ribbonOverlayRef.current.style.opacity = String(ribbonOpacity);
      ribbonOverlayRef.current.style.visibility = ribbonOpacity > 0.01 ? "visible" : "hidden";
      ribbonOverlayRef.current.style.pointerEvents = ribbonOpacity > 0.35 ? "auto" : "none";
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${Math.max(8, Math.round(p * 100))}%`;
    }
    panelRefs.current.forEach((el) => {
      if (!el) return;
      el.style.opacity = String(panelsOpacity);
    });
    STATUS_STEPS.forEach((st, idx) => {
      const done = p >= st.threshold;
      const row = statusRowRefs.current[idx];
      const chk = statusCheckRefs.current[idx];
      if (row) {
        row.style.borderColor = done ? "rgba(212, 168, 83, 0.48)" : "rgba(18, 22, 41, 0.07)";
        row.style.backgroundColor = done ? "rgba(255, 251, 242, 0.95)" : "rgba(248, 249, 252, 0.85)";
      }
      if (chk) {
        chk.style.color = done ? "#10b981" : "#cbd5e1";
      }
    });
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    applyProgressToDom(0);
    if (reducedMotion || !containerRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 72px",
        end: "+=1650",
        pin: stageRef.current,
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: (self) => {
          applyProgressToDom(self.progress);
        },
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const jumpToFrame = (frameId: number) => {
    const targets: Record<number, number> = {
      1: 0.04,
      2: 0.22,
      3: 0.4,
      4: 0.58,
      5: 0.74,
      6: 0.94,
    };
    const p = targets[frameId] ?? 0;
    if (reducedMotion || window.innerWidth < 1024) {
      applyProgressToDom(p);
      return;
    }
    const container = containerRef.current;
    if (!container) return;
    const top = container.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({
      top: top + p * 1650,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={containerRef}
      aria-label="BILEKSA Hero and 3D Scroll Story"
      className="gold-glass-backdrop relative"
    >
      <div
        ref={stageRef}
        className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8"
      >
        {/* Main Hero + Human Scene Layer */}
        <div
          ref={sceneLayerRef}
          className="grid items-center gap-7 will-change-transform lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Column: Crisp Editorial Messaging */}
          <div ref={copyLayerRef} className="lg:col-span-5 space-y-5">
            <div className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#121629]">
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

            <p className="max-w-lg text-base leading-relaxed text-[#434960]">
              Answering incoming calls naturally, handling enquiries, qualifying leads, and booking
              appointments round the clock.
            </p>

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
                className="premium-glass-card inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#121629] transition-transform hover:-translate-y-0.5"
              >
                <span>EXPLORE OUR WORK</span>
              </Link>
            </div>

            <div className="pt-1">
              <div className="premium-glass-card inline-flex items-center gap-2.5 rounded-2xl px-4 py-2 text-xs text-[#434960]">
                <span className="font-bold text-[#121629]">
                  {STORY_FRAMES[activeFrame - 1]?.label}
                </span>
                <span className="text-amber-500/60">•</span>
                <span>{STORY_FRAMES[activeFrame - 1]?.note}</span>
              </div>
            </div>
          </div>

          {/* Right/Main Visual Column */}
          <div className="lg:col-span-7">
            <div className="premium-glass-card overflow-hidden rounded-[2rem] p-1.5">
              <div
                ref={photoZoomRef}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.65rem] bg-[#F5F9FF] will-change-transform"
              >
                <Image
                  src="/images/hero-frame-1.jpg"
                  alt="Executive woman noticing an incoming business call"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-left"
                />
                <Image
                  ref={frame2ImgRef}
                  src="/images/hero-frame-2.jpg"
                  alt="Executive woman reaching to lift the telephone receiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{ opacity: 0 }}
                  className="object-cover object-left"
                />
                <Image
                  ref={frame3ImgRef}
                  src="/images/hero-frame-3.jpg"
                  alt="Executive speaking smoothly with BILEKSA AI Voice Agent beside her"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{ opacity: 0 }}
                  className="object-cover object-left"
                />

                {/* Incoming Call Pill */}
                <div
                  ref={incomingPillRef}
                  className="premium-glass-card absolute bottom-4 left-4 sm:bottom-6 sm:left-6 inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-2"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                  </span>
                  <PhoneIncoming className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-[#121629]">
                    Incoming Business Call
                  </span>
                </div>

                {/* BILEKSA AI Voice Agent Interface Beside Her */}
                <div className="premium-glass-card hidden sm:flex absolute right-4 top-6 md:right-6 md:top-7 w-[18.5rem] lg:w-[20rem] flex-col rounded-3xl p-4 md:p-5">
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
                        activeFrame >= 3
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          activeFrame >= 3 ? "bg-emerald-500" : "bg-blue-500"
                        }`}
                      />
                      {activeFrame >= 3 ? "Live Call" : "Ready"}
                    </span>
                  </div>

                  <div
                    aria-label="Voice waveform"
                    className="mt-3 flex h-10 items-center justify-between gap-1 rounded-2xl bg-[#F5F9FF]/90 px-3 py-2 border border-blue-100/70"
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

                  <div className="mt-3 space-y-1.5">
                    {STATUS_STEPS.map((st, idx) => {
                      const Icon = st.icon;
                      return (
                        <div
                          key={st.label}
                          ref={(el) => {
                            statusRowRefs.current[idx] = el;
                          }}
                          className="flex items-center justify-between rounded-xl border border-slate-900/6 bg-slate-50/80 px-3 py-2 text-xs font-medium text-[#121629] transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="h-3.5 w-3.5 text-blue-600" />
                            <span>{st.label}</span>
                          </span>
                          <CheckCircle2
                            ref={(el) => {
                              statusCheckRefs.current[idx] = el;
                            }}
                            className="h-4 w-4 text-slate-300 transition-colors"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile AI Voice Agent Card */}
              <div className="sm:hidden bg-white/90 p-4 rounded-b-[1.65rem]">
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

        {/* Frame 5 & 6 Overlay: BILEKSA 3D Ribbon Transformation + Floating Panels */}
        <div
          ref={ribbonOverlayRef}
          style={{ opacity: 0, visibility: "hidden", pointerEvents: "none" }}
          className="hidden lg:flex absolute inset-0 flex-col items-center justify-center px-6"
        >
          <div className="relative flex h-[32rem] w-full max-w-6xl items-center justify-center">
            <div className="relative z-10 h-76 w-76">
              <BileksaRibbon3D
                progressRef={progressRef}
                reducedMotion={reducedMotion}
                scale={1.06}
              />
              <div className="pointer-events-none -mt-3 text-center">
                <div className="text-xs font-bold uppercase tracking-[0.26em] text-[#6c738d]">
                  BILEKSA VOICE CORE
                </div>
                <div className="mt-1 text-xl font-bold text-[#121629]">
                  Every Business Call, Handled Intelligently.
                </div>
              </div>
            </div>

            {WEBSITE_PANELS.map((panel, idx) => (
              <Link
                key={panel.title}
                href={panel.href}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                style={{ opacity: 0 }}
                className={`premium-glass-card absolute z-20 w-52 rounded-2xl p-4 transition-transform hover:-translate-y-1 ${panel.pos}`}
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

        {/* Interactive Chapter Scrubber */}
        <div className="premium-glass-card mt-5 lg:mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {STORY_FRAMES.map((frame) => {
              const isCurrent = activeFrame === frame.id;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => jumpToFrame(frame.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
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
            <span>{reducedMotion ? "Interactive Chapter Preview" : "Scroll to animate"}</span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/80">
              <div
                ref={progressBarRef}
                className="h-full bileksa-gradient-bg"
                style={{ width: "8%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
