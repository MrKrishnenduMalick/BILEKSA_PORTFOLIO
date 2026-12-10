export interface ProjectCaseStudy {
  slug: "estara" | "adamas-ai";
  name: string;
  subtitle: string;
  industry: string;
  statusLabel: string;
  statusNote: string;
  accentGradient: string;
  pastelSurface: string;
  heroImage: string;
  secondaryImage?: string;
  overview: string;
  businessProblem: string[];
  solution: string[];
  actualFunctionality: string[];
  workflow: { step: string; title: string; detail: string }[];
  architecture: { layer: string; detail: string }[];
  verifiedScopeNote: string;
}

export interface SolutionShowcase {
  id: string;
  title: string;
  categoryLabel: string;
  statusLabel: "Solution Blueprint" | "Prototype Concept";
  industry: string;
  summary: string;
  capabilities: string[];
  outcome: string;
  accentClass: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "estara",
    name: "ESTARA",
    subtitle: "Real Estate AI Sales Consultant",
    industry: "Real Estate",
    statusLabel: "Working Demo System",
    statusNote:
      "Complete internal demo & engineering system built on fictional property listings and tested against local databases and mocked voice gateways.",
    accentGradient: "from-sky-500 via-blue-600 to-violet-600",
    pastelSurface: "bg-[#F5F9FF]",
    heroImage: "/images/industry-real-estate.jpg",
    overview:
      "ESTARA is a domain-focused real estate AI sales assistant featuring its voice and chat persona, Priya. She handles incoming property buyer enquiries, works through buyer requirements, recommends homes exclusively from verified listing records, addresses objections honestly, and requests site visits for staff confirmation.",
    businessProblem: [
      "Property enquiries frequently arrive after office hours or during peak site-visit schedules when sales consultants cannot answer.",
      "Unqualified calls consume senior agent time on repetitive questions around budget, possession timelines, and bedroom configurations.",
      "Generic chatbots risk inventing prices, availability, or completion dates—creating compliance and trust issues for developers and brokers.",
    ],
    solution: [
      "Built a deterministic conversation engine that separates business decisions from spoken phrasing so every price, size, and availability figure comes strictly from approved listing records.",
      "Enforced strict budget and must-have filters (for example, proximity requirements or possession dates) while transparently stating whenever search criteria are widened.",
      "Structured site-visit scheduling so the voice agent collects buyer preferences and requests a slot, leaving final confirmation to signed-in human staff.",
    ],
    actualFunctionality: [
      "Voice (Vapi gateway) and web chat consultation in English, Hindi, Hinglish, and Bengali.",
      "Deterministic requirement parsing for city, property type, bedrooms, strict vs. flexible budget, timeline, and must-haves.",
      "Verified document-backed Q&A with citations—falling back transparently when no confirmed company document covers a question.",
      "Post-call transcript fact-checking and lead scoring into a staff dashboard with site-visit request queues and callback scheduling.",
      "Cross-call caller continuity gated by identity verification so returning buyers do not repeat criteria.",
    ],
    workflow: [
      {
        step: "01",
        title: "Incoming Buyer Call",
        detail: "Priya answers immediately in the caller's language and captures core preferences.",
      },
      {
        step: "02",
        title: "Deterministic Matching",
        detail: "The engine filters approved listings strictly by budget rules and hard must-haves.",
      },
      {
        step: "03",
        title: "Honest Objection Handling",
        detail: "Price, location, and possession doubts are answered from verified property records.",
      },
      {
        step: "04",
        title: "Site Visit Request & Handoff",
        detail: "A visit request and structured call summary appear in the sales team dashboard for human confirmation.",
      },
    ],
    architecture: [
      {
        layer: "Voice & Telephony Gateway",
        detail: "Vapi tool gateway connected to a single `consult_buyer` decision endpoint per turn.",
      },
      {
        layer: "Deterministic Engine (FastAPI)",
        detail: "Intent rules, budget enforcement, reference resolution ('the second one'), and pre-speech claim validation.",
      },
      {
        layer: "Data & Staff Console (Next.js + Postgres)",
        detail: "Public property explorer, simulated consultation interface, staff CRM pipeline, and post-call transcript audit.",
      },
    ],
    verifiedScopeNote:
      "Honest Status: Complete demo system using a fictional 1,182-property dataset across 33 cities for demonstration and evaluation; no live client deployment or external endorsement is claimed.",
  },
  {
    slug: "adamas-ai",
    name: "Adamas AI",
    subtitle: "Education AI Admissions Counsellor (Tara)",
    industry: "Higher Education",
    statusLabel: "Engineering Prototype",
    statusNote:
      "Full-stack admissions counselling prototype built around published academic schedules and tested locally against automated evaluation suites.",
    accentGradient: "from-violet-600 via-fuchsia-500 to-orange-500",
    pastelSurface: "bg-[#F8F7FC]",
    heroImage: "/images/adamas-home.png",
    secondaryImage: "/images/adamas-dashboard.png",
    overview:
      "Adamas AI (featuring the counsellor persona Tara) is an education admissions prototype designed to help prospective students and parents explore university programmes, check academic eligibility, understand fee structures and scholarships, and book callbacks with human admissions staff.",
    businessProblem: [
      "Prospective students and parents call with urgent questions on stream eligibility, lateral entry, fees, scholarships, and hostel safety—often outside administrative hours.",
      "High seasonal enquiry spikes during admissions cycles create long wait times and missed prospective student leads.",
      "Admissions information demands precision: quoting an inaccurate fee or eligibility rule misleads families.",
    ],
    solution: [
      "Created a rule-based admissions decision engine backed by structured programme catalogues and official fee/scholarship tables.",
      "Designed parent-friendly hostel counselling that shares strictly verified facts and explicitly marks unpublished operational details for staff follow-up.",
      "Integrated structured human callback requests with unique reference IDs and status stages, plus dedicated safety-first student wellbeing guardrails.",
    ],
    actualFunctionality: [
      "Multi-language support across English, Devanagari Hindi, romanised Hindi, and Hinglish.",
      "Programme discovery, stream/percentage eligibility verification, and what-if / multi-constraint comparisons.",
      "2027–28 fee and scholarship breakdowns grounded strictly in tabular schedule data.",
      "Staff admissions dashboard displaying open requests, conversation trails, programme interest breakdown, and tool logs.",
      "Consent-based callback booking with unique tracking references and privacy-preserving wellbeing counters.",
    ],
    workflow: [
      {
        step: "01",
        title: "Student or Parent Enquiry",
        detail: "Caller asks about programmes, marks eligibility, fees, or campus hostel questions by voice or chat.",
      },
      {
        step: "02",
        title: "Rule-Based Verification",
        detail: "Engine checks published academic eligibility rules and official fee/scholarship figures.",
      },
      {
        step: "03",
        title: "Transparent Boundaries",
        detail: "Unpublished details are never guessed; Tara clearly offers a consent-based staff callback.",
      },
      {
        step: "04",
        title: "Admissions Team Queue",
        detail: "Requests enter the staff dashboard with full context and a trackable reference code.",
      },
    ],
    architecture: [
      {
        layer: "Vapi Control Layer",
        detail: "Single assistant orchestrating 30 backend counsellor tools with admin-managed sync and verification.",
      },
      {
        layer: "Counsellor Decision Engine",
        detail: "16 modular domain engines covering eligibility, finance, pathways, hostel facts, and psychological safety.",
      },
      {
        layer: "Admissions Console (Next.js + Postgres)",
        detail: "Public Talk-to-Tara interface, knowledge explorer, staff request queue, and tool inspection logs.",
      },
    ],
    verifiedScopeNote:
      "Honest Status: Engineering prototype built and tested against scenario suites and mocked voice APIs; presented strictly as a technical capability showcase, not an official institutional endorsement.",
  },
];

export const SOLUTION_SHOWCASES: SolutionShowcase[] = [
  {
    id: "real-estate-receptionist",
    title: "Real Estate AI Receptionist",
    categoryLabel: "Real Estate",
    statusLabel: "Solution Blueprint",
    industry: "Property Developers & Brokerages",
    summary:
      "Answers inbound buyer and tenant calls 24/7, captures budget, preferred localities, and timeline, and routes qualified buyers directly to site-visit calendars.",
    capabilities: [
      "Instant call pickup with natural conversational flow",
      "Budget, bedroom, and location qualification",
      "Site visit slot coordination & CRM logging",
    ],
    outcome: "No missed property enquiries during evenings, weekends, or busy site tours.",
    accentClass: "from-sky-500 to-blue-600",
  },
  {
    id: "service-business-receptionist",
    title: "Service Business AI Receptionist",
    categoryLabel: "Service Businesses",
    statusLabel: "Solution Blueprint",
    industry: "Clinics, Consultancies & Home Services",
    summary:
      "Handles routine service enquiries, explains service hours and preparation details, captures caller contact details, and escalates urgent cases to on-duty staff.",
    capabilities: [
      "Natural triage of service requests & FAQs",
      "Caller detail capture & callback scheduling",
      "Warm transfer to human team when required",
    ],
    outcome: "Reception teams stay focused on in-person clients without losing phone leads.",
    accentClass: "from-violet-500 to-purple-600",
  },
  {
    id: "ai-appointment-agent",
    title: "AI Appointment Agent",
    categoryLabel: "Scheduling & Follow-Up",
    statusLabel: "Prototype Concept",
    industry: "Appointment-Driven Businesses",
    summary:
      "Automates booking, rescheduling, and pre-appointment qualification over natural voice calls while syncing confirmed slots with business calendars.",
    capabilities: [
      "24/7 booking, rescheduling & cancellation support",
      "Pre-visit requirement capture",
      "Structured confirmation summaries for staff",
    ],
    outcome: "Turns missed after-hours phone rings into confirmed calendar appointments.",
    accentClass: "from-fuchsia-500 to-pink-600",
  },
  {
    id: "ai-student-enquiry-agent",
    title: "AI Student Enquiry Agent",
    categoryLabel: "Education",
    statusLabel: "Prototype Concept",
    industry: "Universities, Colleges & Training Institutes",
    summary:
      "Supports prospective students and families with course overviews, eligibility criteria, admissions deadlines, and counsellor callback bookings.",
    capabilities: [
      "Programme & eligibility guidance from verified data",
      "Parent & student multi-language support",
      "Lead capture for admissions counsellors",
    ],
    outcome: "Accessible, consistent admissions guidance across peak application windows.",
    accentClass: "from-orange-500 to-amber-500",
  },
];
