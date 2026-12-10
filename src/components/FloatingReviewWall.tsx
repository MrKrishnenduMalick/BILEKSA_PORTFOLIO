"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  INITIAL_INDUSTRY_PERSPECTIVES,
  ReviewEntry,
  selectVisibleReviews,
} from "@/data/reviews";
import { Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FloatingReviewWallProps {
  reviews?: ReviewEntry[];
}

const CARD_LAYOUT_OFFSETS = [
  "lg:col-span-4 lg:translate-y-0",
  "lg:col-span-4 lg:translate-y-10",
  "lg:col-span-4 lg:-translate-y-4",
  "lg:col-span-5 lg:col-start-2 lg:translate-y-4",
  "lg:col-span-5 lg:translate-y-12",
];

export function FloatingReviewWall({
  reviews = INITIAL_INDUSTRY_PERSPECTIVES,
}: FloatingReviewWallProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { isAttributedMode, items } = selectVisibleReviews(reviews);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".review-float-card", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="perspectives"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      {/* Subtle pastel ambient glows inspired by the editorial review reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[8%] h-96 w-96 rounded-full bg-[#E0EEFF]/70 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[6%] h-[26rem] w-[26rem] rounded-full bg-[#F3E8FF]/65 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-96 rounded-full bg-[#FFF0E5]/70 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/8 bg-[#F8F7FC] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#434960]">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            <span>{isAttributedMode ? "Verified Reviews" : "Industry Perspectives"}</span>
          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
            WHAT PEOPLE SAY ABOUT BILEKSA
          </h2>
          <p className="mt-4 text-base text-[#434960] sm:text-lg">
            Real perspectives. Genuine conversations. Better business experiences.
          </p>

          {!isAttributedMode && (
            <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-[#6c738d]">
              Honest Transparency: These cards summarise early conversations across real estate and
              education. Attributed client reviews will be published here only after formal review
              wording and identity permissions are approved.
            </p>
          )}
        </div>

        {/* Asymmetric Floating Editorial Card Wall */}
        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          {items.map((item, idx) => {
            const positionClass =
              CARD_LAYOUT_OFFSETS[idx % CARD_LAYOUT_OFFSETS.length];

            return (
              <article
                key={item.id}
                className={`review-float-card floating-review-card group relative rounded-3xl p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1.5 ${positionClass}`}
                style={{
                  boxShadow: `0 24px 60px -20px ${item.glowColor}, 0 8px 24px -8px rgba(18, 22, 41, 0.06)`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {item.permissionStatus === "approved" && item.photographUrl ? (
                      <Image
                        src={item.photographUrl}
                        alt={item.reviewerName || "Reviewer"}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow-sm"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.accentGradient} text-sm font-bold tracking-wider text-white shadow-sm ring-4 ring-white`}
                      >
                        {item.monogram}
                      </div>
                    )}

                    <div>
                      {item.permissionStatus === "approved" && item.reviewerName ? (
                        <>
                          <div className="text-sm font-bold text-[#121629]">
                            {item.reviewerName}
                          </div>
                          <div className="text-xs text-[#6c738d]">
                            {[item.designation, item.organisation]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="inline-block rounded-full bg-[#F5F9FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700">
                            {item.insightLabel}
                          </span>
                          <div className="mt-1 text-xs font-medium text-[#6c738d]">
                            {item.category}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {item.relatedProject && item.relatedProject !== "General" && (
                    <span className="rounded-full border border-slate-900/8 bg-[#F8F7FC] px-2.5 py-1 text-[11px] font-semibold text-[#434960]">
                      {item.relatedProject}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-base font-bold tracking-tight text-[#121629] sm:text-lg">
                  {item.insightTitle}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#434960]">
                  &ldquo;{item.approvedFeedback}&rdquo;
                </p>

                {item.permissionStatus === "approved" && item.reviewDate && (
                  <div className="mt-4 text-xs text-[#6c738d]">
                    Approved {item.reviewDate}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
