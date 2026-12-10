"use client";

import Image from "next/image";
import {
  INITIAL_INDUSTRY_PERSPECTIVES,
  ReviewEntry,
  selectVisibleReviews,
} from "@/data/reviews";
import { Sparkles } from "lucide-react";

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
  const { isAttributedMode, items } = selectVisibleReviews(reviews);

  return (
    <section
      id="perspectives"
      className="gold-glass-backdrop relative overflow-hidden py-20 sm:py-28"
    >
      <div className="gold-strip-line absolute inset-x-0 top-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="premium-glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>{isAttributedMode ? "Verified Reviews" : "Industry Perspectives"}</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-5xl">
            WHAT PEOPLE SAY ABOUT BILEKSA
          </h2>
          <p className="mt-3 text-base text-slate-200 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] sm:text-lg">
            Real perspectives. Genuine conversations. Better business experiences.
          </p>

          {!isAttributedMode && (
            <p className="mx-auto mt-2.5 text-xs text-slate-300">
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
                className={`floating-review-card group relative rounded-3xl p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1.5 ${positionClass}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {item.permissionStatus === "approved" && item.photographUrl ? (
                      <Image
                        src={item.photographUrl}
                        alt={item.reviewerName || "Reviewer"}
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-full object-cover ring-2 ring-amber-300/60 shadow-sm"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.accentGradient} text-xs font-bold tracking-wider text-white shadow-sm ring-2 ring-white/25`}
                      >
                        {item.monogram}
                      </div>
                    )}

                    <div>
                      {item.permissionStatus === "approved" && item.reviewerName ? (
                        <>
                          <div className="text-sm font-bold text-white">
                            {item.reviewerName}
                          </div>
                          <div className="text-xs text-slate-300">
                            {[item.designation, item.organisation]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        </>
                      ) : (
                        <span className="inline-block rounded-full border border-amber-300/30 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-200">
                          {item.insightLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  {item.relatedProject && item.relatedProject !== "General" && (
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                      {item.relatedProject}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-base font-bold tracking-tight text-white">
                  {item.insightTitle}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-200">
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
