export type ReviewCategory =
  | "Client Review"
  | "Demo Feedback"
  | "Industry Feedback"
  | "Project Feedback";

export type PermissionStatus = "approved" | "pending" | "internal_insight";

/**
 * Reusable review schema for BILEKSA.
 * Attributed reviews are only rendered publicly when `permissionStatus === "approved"`,
 * ensuring no unverified names, organisations, or endorsements are published.
 */
export interface ReviewEntry {
  id: string;
  reviewerName?: string;
  photographUrl?: string;
  designation?: string;
  organisation?: string;
  approvedFeedback: string;
  reviewDate?: string;
  relatedProject?: "ESTARA" | "Adamas AI" | "BILEKSA Voice Core" | "General";
  category: ReviewCategory;
  permissionStatus: PermissionStatus;
  /** Non-attributed editorial insight fields used before formal permissions are collected */
  insightLabel: string;
  insightTitle: string;
  monogram: string;
  accentGradient: string;
  glowColor: string;
}

export const INITIAL_INDUSTRY_PERSPECTIVES: ReviewEntry[] = [
  {
    id: "insight-real-estate",
    insightLabel: "REAL ESTATE INSIGHT",
    insightTitle: "CAPTURING EVERY PROPERTY OPPORTUNITY.",
    approvedFeedback:
      "Industry conversations highlight the potential value of answering property enquiries promptly, understanding buyer requirements and creating more opportunities for site visits.",
    relatedProject: "ESTARA",
    category: "Industry Feedback",
    permissionStatus: "internal_insight",
    monogram: "RE",
    accentGradient: "from-sky-500 to-indigo-500",
    glowColor: "rgba(56, 189, 248, 0.16)",
  },
  {
    id: "insight-service-business",
    insightLabel: "SERVICE BUSINESS INSIGHT",
    insightTitle: "FREEING TEAMS FOR HIGH-VALUE WORK.",
    approvedFeedback:
      "Consistent call responsiveness helps service teams handle routine incoming enquiries reliably while allowing staff to focus on complex client delivery.",
    relatedProject: "BILEKSA Voice Core",
    category: "Industry Feedback",
    permissionStatus: "internal_insight",
    monogram: "SB",
    accentGradient: "from-violet-500 to-fuchsia-500",
    glowColor: "rgba(139, 92, 246, 0.15)",
  },
  {
    id: "insight-education",
    insightLabel: "EDUCATION INSIGHT",
    insightTitle: "MAKING ADMISSIONS INFORMATION MORE ACCESSIBLE.",
    approvedFeedback:
      "Industry conversations highlight the potential value of providing students and parents with timely information about courses, eligibility and admissions.",
    relatedProject: "Adamas AI",
    category: "Industry Feedback",
    permissionStatus: "internal_insight",
    monogram: "ED",
    accentGradient: "from-fuchsia-500 to-orange-400",
    glowColor: "rgba(236, 72, 153, 0.14)",
  },
  {
    id: "insight-operations",
    insightLabel: "OPERATIONS INSIGHT",
    insightTitle: "RELIABLE COVERAGE BEYOND OFFICE HOURS.",
    approvedFeedback:
      "Structured voice workflows can absorb repetitive questions and after-hours call volume so urgent opportunities are logged cleanly for morning follow-up.",
    relatedProject: "General",
    category: "Industry Feedback",
    permissionStatus: "internal_insight",
    monogram: "OP",
    accentGradient: "from-cyan-500 to-blue-600",
    glowColor: "rgba(14, 165, 233, 0.14)",
  },
  {
    id: "insight-customer-experience",
    insightLabel: "CUSTOMER EXPERIENCE",
    insightTitle: "A CALM, PROFESSIONAL FIRST IMPRESSION.",
    approvedFeedback:
      "A prompt and natural spoken response reassures callers immediately, captures their intent accurately, and sets clear expectations for the next step.",
    relatedProject: "General",
    category: "Industry Feedback",
    permissionStatus: "internal_insight",
    monogram: "CX",
    accentGradient: "from-amber-400 to-orange-500",
    glowColor: "rgba(251, 146, 60, 0.16)",
  },
];

/**
 * Helper to merge future approved client/demo reviews alongside fallback industry insights.
 * Only entries with `permissionStatus === "approved"` expose personal identity attributes.
 */
export function selectVisibleReviews(entries: ReviewEntry[]): {
  isAttributedMode: boolean;
  items: ReviewEntry[];
} {
  const approved = entries.filter((item) => item.permissionStatus === "approved");
  if (approved.length > 0) {
    return { isAttributedMode: true, items: approved };
  }
  return { isAttributedMode: false, items: INITIAL_INDUSTRY_PERSPECTIVES };
}
