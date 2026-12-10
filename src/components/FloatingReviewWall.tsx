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
  "lg:col-span-4 lg:translate-y-8",
  "lg:col-span-4 lg:-translate-y-3",
  "lg:col-span-5 lg:col-start-2 lg:translate-y-3",
  "lg:col-span-5 lg:translate-y-9",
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
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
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
      className="gold-glass-backdrop relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="gold-strip-line absolute inset-x-0 top-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#121629]">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>{isAttributedMode ? "Verified Reviews" : "Industry Perspectives"}</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#121629] sm:text-5xl">
            WHAT PEOPLE SAY ABOUT BILEKSA
          </h2>
          <p className="mt-3 text-base text-[#434960] sm:text-lg">
            Real perspectives. Genuine conversations. Better business experiences.
          </p>

          {!isAttributedMode && (
            <p className="mx-auto mt-2.5 text-xs text-[#6c738d]">
              Early industry insights across real estate &amp; education—attributed reviews publish
              only with formal approval.
            </p>
          )}
        </div>

        {/* Asymmetric Floating Editorial Card Wall */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7 lg:pb-10">
          {items.map((item, idx) => {
            const positionClass =
              CARD_LAYOUT_OFFSETS[idx % CARD_LAYOUT_OFFSETS.length];

            return (
              <article
                key={item.id}
                className={`review-float-card floating-review-card group relative rounded-3xl p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1.5 ${positionClass}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {item.permissionStatus === "approved" && item.photographUrl ? (
                      <Image
                        src={item.photographUrl}
                        alt={item.reviewerName || "Reviewer"}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow-sm"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.accentGradient} text-xs font-bold tracking-wider text-white shadow-sm ring-2 ring-white`}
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
                        <span className="inline-block rounded-full bg-[#F5F9FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700">
                          {item.insightLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  {item.relatedProject && item.relatedProject !== "General" && (
                    <span className="rounded-full border border-amber-900/12 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#434960]">
                      {item.relatedProject}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-base font-bold tracking-tight text-[#121629]">
                  {item.insightTitle}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#434960]">
                  &ldquo;{item.approvedFeedback}&rdquo;
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
